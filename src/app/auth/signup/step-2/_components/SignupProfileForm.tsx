"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import PhoneNumberField from "@/app/portal/join-community/_components/PhoneNumberField";
import AuthField, { AuthSelect } from "../../../_components/AuthField";
import PrimaryButton from "../../../_components/PrimaryButton";
import styles from "../../../auth.module.css";

const cities = ["Birmingham", "Bradford", "Leicester", "London", "Manchester"] as const;
const referralSources = ["A friend or family member", "Instagram", "Facebook", "Google", "An event"] as const;
const genders = ["Female", "Male"] as const;
const shiaOptions = ["Yes", "No"] as const;

export default function SignupProfileForm() {
  const router = useRouter();
  const [previewUrl, setPreviewUrl] = useState<string>();
  const [gender, setGender] = useState("");

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  return (
    <form
      className={`${styles.form} ${styles.signupForm}`}
      onSubmit={(event) => {
        event.preventDefault();
        if (gender !== "Female") return;
        router.push("/auth/signup/step-3");
      }}
    >
      <div className={styles.profileUpload}>
        <Image src={previewUrl ?? "/auth/signup/profile-placeholder.png"} alt="Profile preview" width={130} height={130} unoptimized={Boolean(previewUrl)} />
        <label htmlFor="profilePhoto" aria-label="Choose a profile photo">
          <Image src="/auth/signup/profile-edit.png" alt="" width={34} height={34} />
        </label>
        <input
          id="profilePhoto"
          name="profilePhoto"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setPreviewUrl((currentUrl) => {
              if (currentUrl) URL.revokeObjectURL(currentUrl);
              return URL.createObjectURL(file);
            });
          }}
        />
      </div>

      <div className={styles.fieldRow}>
        <AuthField autoComplete="given-name" icon="user" label="First Name" name="firstName" placeholder="First Name" />
        <AuthField autoComplete="additional-name" icon="user" label="Middle Name" name="middleName" optional placeholder="Middle Name" required={false} />
      </div>
      <div className={styles.fieldRow}>
        <AuthField autoComplete="family-name" icon="user" label="Last Name" name="lastName" placeholder="Last Name" />
        <AuthField icon="user" label="Profile Name (visible to others)" name="profileName" placeholder="Profile Name" />
      </div>
      <AuthField autoComplete="bday" label="Date of Birth" name="dateOfBirth" placeholder="Date of Birth" type="date" />
      <PhoneNumberField />
      <AuthSelect label="Gender" name="gender" onChange={setGender} placeholder="Select your gender" options={genders} />
      {gender && gender !== "Female" && <p className={styles.formError} role="alert">Nothing But Beauty Portal is a women-only community. Membership is open to women only.</p>}
      <AuthSelect label="Are you Shia Ithna Ashari (Believe in 12 Imams)?" name="shiaIthnaAshari" placeholder="Select an option" options={shiaOptions} />
      <AuthSelect icon="location" label="City" name="city" placeholder="Enter City Name" options={cities} />
      <AuthSelect optional label="How did you hear about us?" name="referralSource" placeholder="Select an option" options={referralSources} />

      <label className={styles.declaration}>
        <input name="womanConfirmed" type="checkbox" required />
        <span>I confirm that I am a woman and understand that this portal is a private, women-only community.</span>
      </label>
      <label className={styles.declaration}>
        <input name="truthAffirmed" type="checkbox" required />
        <span>&quot;Surely Allah does not guide him aright who is a liar, ungrateful.&quot; (Quran 39:3) I affirm that the information provided is true to the best of my knowledge and belief.</span>
      </label>
      <label className={styles.declaration}>
        <input name="beliefAffirmed" type="checkbox" required />
        <span>I believe in: La ilaha illallaho Mohammad-ur Rasool Allah Ali-un Wali Ullah Wasi-o Rasool Allah wa Khalifato hu bila fasl. Translation: I bear witness that there is no God but Allah, Muhammad is the messenger of Allah, Ali is the Wali of Allah.</span>
      </label>

      <PrimaryButton>Continue</PrimaryButton>
    </form>
  );
}
