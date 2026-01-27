import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  const secretKey = process.env.SECRET_RECAPTCHA_KEY;
  const postData = await req.json();

  const { gRecaptchaToken } = postData;

  let res;


  const formData = `secret=${secretKey}&response=${gRecaptchaToken}`;

  try {
    res = await axios.post(
      "https://www.google.com/recaptcha/api/siteverify",
      formData,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    console.log("Google reCAPTCHA Response:", res.data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: error }, { status: 500 });
  }

  if (res && res.data?.success && res.data?.score > 0.5) {
    return NextResponse.json({
      success: true,
      score: res.data.score,
    });
  } else {
    return NextResponse.json({ success: false });
  }

}
