"use client";

import ErrorList from "@/components/doctor-review/ErrorList";
import OptionSelector from "@/components/doctor-review/OptionSelector";
import QuestionYesNo from "@/components/doctor-review/QuestionYesNo";
import TextareaWithCounter from "@/components/doctor-review/TextareaWithCounter";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

type WaitTimeOption =
  | "No Waiting Time"
  | "10 min"
  | "15 min"
  | "20 min"
  | "30 min"
  | "45 min"
  | "1 hour"
  | "2 hour";

type ConsultTimeOption = "5 min" | "10 min" | "20 min" | "30 min" | "1 hour";

export default function DoctorReviewForm() {
  const router = useRouter();
  const params = useParams();
  const { t } = useTranslation();

  const [satisfied, setSatisfied] = useState<null | boolean>(null);
  const [waitTime, setWaitTime] = useState<WaitTimeOption | null>(null);
  const [consultTime, setConsultTime] = useState<ConsultTimeOption | null>(null);
  const [environmentSatisfied, setEnvironmentSatisfied] = useState<null | boolean>(null);
  const [staffSatisfied, setStaffSatisfied] = useState<null | boolean>(null);
  const [diagnosisSatisfied, setDiagnosisSatisfied] = useState<null | boolean>(null);
  const [processEasy, setProcessEasy] = useState<null | boolean>(null);
  const [story, setStory] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const waitOptions: WaitTimeOption[] = [
    "No Waiting Time",
    "10 min",
    "15 min",
    "20 min",
    "30 min",
    "45 min",
    "1 hour",
    "2 hour",
  ];

  const consultOptions: ConsultTimeOption[] = ["5 min", "10 min", "20 min", "30 min", "1 hour"];

  function validate() {
    const e: string[] = [];
    if (satisfied === null) e.push(t("errorOverallSatisfaction"));
    if (!waitTime) e.push(t("errorWaitTime"));
    if (!consultTime) e.push(t("errorConsultTime"));
    if (environmentSatisfied === null) e.push(t("errorEnvironment"));
    if (staffSatisfied === null) e.push(t("errorStaff"));
    if (diagnosisSatisfied === null) e.push(t("errorDiagnosis"));
    if (processEasy === null) e.push(t("errorProcess"));
    if (story.trim().length < 10) e.push(t("errorStory"));
    return e;
  }

  async function onSubmit(e: React.FormEvent) {
  e.preventDefault();
  setErrors([]);

  const validation = validate();
  if (validation.length) {
    setErrors(validation);
    return;
  }

  setSubmitting(true);

  const payload = {
    doctorId: params.id,
    satisfied,
    waitTime,
    consultTime,
    environmentSatisfied,
    staffSatisfied,
    diagnosisSatisfied,
    processEasy,
    story,
    anonymous,
  };

  try {
    const res = await fetch("/api/doctor-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    // ❌ Doctor trying to submit review
    if (res.status === 403) {
      toast.error(data.message);
      setErrors([data.message]);
      return;
    }

    if (!res.ok) {
      throw new Error(data.message || t("errorSubmit"));
    }

    toast.success(t("thankYou"));
    router.back();
  } catch (err: any) {
    toast.error(err.message);
    setErrors([err.message]);
  } finally {
    setSubmitting(false);
  }
}


  return (
    <form
      onSubmit={onSubmit}
      className="max-w-3xl mx-auto bg-white md:p-8 p-3 md:my-2 my-0 rounded-2xl shadow-lg space-y-6 border border-gray-100"
    >
      <div className="flex justify-between items-start flex-col md:flex-row">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">{t("submitYourReview")}</h2>
          <p className="text-sm text-gray-500 mt-1">{t("yourFeedbackHelps")}</p>
        </div>
        <span className="text-sm text-gray-400">{new Date().toLocaleDateString()}</span>
      </div>

      <ErrorList errors={errors} />

      <QuestionYesNo
        label={t("overallSatisfaction")}
        description={t("overallExperienceQuestion")}
        value={satisfied}
        onChange={setSatisfied}
      />

      <OptionSelector
        label={t("waitTime")}
        description={t("consultationWaitQuestion")}
        options={waitOptions}
        selected={waitTime}
        onSelect={setWaitTime}
      />

      <OptionSelector
        label={t("consultationTime")}
        description={t("consultationTimeQuestion")}
        options={consultOptions}
        selected={consultTime}
        onSelect={setConsultTime}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <QuestionYesNo
          label={t("environment")}
          description={t("environmentQuestion")}
          value={environmentSatisfied}
          onChange={setEnvironmentSatisfied}
        />
        <QuestionYesNo
          label={t("staff")}
          description={t("staffQuestion")}
          value={staffSatisfied}
          onChange={setStaffSatisfied}
        />
        <QuestionYesNo
          label={t("diagnosis")}
          description={t("diagnosisQuestion")}
          value={diagnosisSatisfied}
          onChange={setDiagnosisSatisfied}
        />
        <QuestionYesNo
          label={t("processEase")}
          description={t("processEaseQuestion")}
          value={processEasy}
          onChange={setProcessEasy}
        />
      </div>

      <TextareaWithCounter
        label={t("tellYourStory")}
        description={t("experienceHelpQuestion")}
        value={story}
        onChange={setStory}
        maxLength={2000}
        anonymous={anonymous}
        setAnonymous={setAnonymous}
      />

      <div className="flex justify-between items-center">
        <p className="text-xs text-gray-500">{t("reviewFooter")}</p>
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-2 rounded-lg text-sm font-medium text-white transition-all shadow-md bg-primary active:scale-95"
        >
          {submitting ? t("submitting") : t("submit")}
        </button>
      </div>
    </form>
  );
}
