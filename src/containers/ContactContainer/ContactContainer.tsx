'use client'

import { ContactComponent } from "@/components/ContactComponent/ContactComponent";
import axios from "axios";
import { useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

export const ContactContainer = () => {

  const { executeRecaptcha } = useGoogleReCaptcha();


    const [btnSubmitClicked, setBtnSubmitClicked] = useState(false);
    const [notification, setNotification] = useState<{
      content: string,
      isOpen: boolean
    }>({
      content: "",
      isOpen: false,
    });

    const handleSubmit = (async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setBtnSubmitClicked(true);


    if (!executeRecaptcha) {
      console.log("not available to execute rechaptcha");
      return;
    }

    const gRecaptchaToken = await executeRecaptcha("inquirySubmit");


    const resReCaptcha = await axios({
      method: "post",
      url: "/api/recaptcha",
      data: {
        gRecaptchaToken,
      },
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
    });


    if (resReCaptcha?.data?.success === true) {
      console.log(`Success with score: ${resReCaptcha?.data?.success}`);
    } else {
      console.log(`Failure with score: ${resReCaptcha?.data?.success}`);
    }
    
        try {

          const form = e.target as HTMLFormElement;
          const formData = new FormData(form);
          const name = formData.get('name') as string;
          const lastName = formData.get('lastName') as string;
          const email = formData.get('email') as string;
          const city = formData.get('city') as string;
          const phone = formData.get('phone') as string;
          const message = formData.get('message') as string;
          const recaptchaToken = formData.get('recaptchaToken') as string;
          await submitForm({
            formData: { name, lastName, city, email, message, phone},
            recaptchaToken
          });

        } catch (error) {
          setBtnSubmitClicked(false);
          console.log(error);
        }
    });

    const submitForm = async ({
        formData,
        recaptchaToken
      }: {
        formData: {
          name: string,
          lastName: string;
          email: string,
          city: string,
          phone: string,
          message: string,
        },
        recaptchaToken: string
      }) => {
          const response = await fetch(`${window.location.origin}/api/contact`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ formData, recaptchaToken })
          });
    
          const respuesta = await response.json();
    
          if (respuesta.status === 200) {
            setBtnSubmitClicked(false);
            setNotification({
              content: "¡Email enviado con éxito!",
              isOpen: true,
            });
            setTimeout(() => {
              setNotification({
                content: "",
                isOpen: false,
              });
            }, 5000);
            return;
          } else {
          setBtnSubmitClicked(false);
          setNotification({
            content: "Ocurrió un error al enviar el email. Intentá nuevamente.",
            isOpen: true,
          });
          setTimeout(() => {
            setNotification({
              content: "",
              isOpen: false,
            });
          }, 5000);
          return;
         }
    } 

    return(
        <ContactComponent
      handleSubmit={handleSubmit}
      notification={notification}
      btnSubmitClicked={btnSubmitClicked}
    />

    )
};
    
    
