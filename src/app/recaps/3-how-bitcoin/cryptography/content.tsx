"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CipherDemo from "@/components/recap-kit/CipherDemo";
import KeyPairDemo from "@/components/recap-kit/KeyPairDemo";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "3-how-bitcoin";
const SECTIONS = ["virtualization", "cryptography", "ecash", "utxo", "resources"];

function getNav(idx: number, t: (k: string) => string) {
  const prev = idx > 0 ? { title: t(`mc3.card.${SECTIONS[idx - 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx - 1]}` } : null;
  const next = idx < SECTIONS.length - 1 ? { title: t(`mc3.card.${SECTIONS[idx + 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx + 1]}` } : null;
  return { prevSection: prev, nextSection: next };
}

export default function CryptographyPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav(1, t);

  useEffect(() => {
    if (getRecapProgress(SLUG)?.completedSections?.includes("cryptography")) setCompleted(true);
  }, []);

  const handleComplete = useCallback(() => {
    markSectionComplete(SLUG, "cryptography");
    setCompleted(true);
  }, []);

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc3.symmetric.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc3.symmetric.desc")}</p>
        </div>
        <CipherDemo
          labels={{
            title: t("mc3.cipher.title"),
            inputLabel: t("mc3.cipher.input"),
            keyLabel: t("mc3.cipher.key"),
            outputLabel: t("mc3.cipher.output"),
            encryptBtn: t("mc3.cipher.encrypt"),
            decryptBtn: t("mc3.cipher.decrypt"),
            placeholder: t("mc3.cipher.placeholder"),
            explanation: t("mc3.cipher.explanation"),
            limitation: t("mc3.cipher.limitation"),
          }}
        />
        <div>
          <h2 className="text-lg font-semibold mb-2">{t("mc3.asymmetric.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("mc3.asymmetric.desc")}</p>
        </div>
        <KeyPairDemo
          onComplete={handleComplete}
          labels={{
            title: t("mc3.keypair.title"),
            generateKeys: t("mc3.keypair.generate"),
            privateKey: t("mc3.keypair.private"),
            publicKey: t("mc3.keypair.public"),
            modeEncrypt: t("mc3.keypair.modeEncrypt"),
            modeSign: t("mc3.keypair.modeSign"),
            encStep1: t("mc3.keypair.encStep1"),
            encStep2: t("mc3.keypair.encStep2"),
            encStep3: t("mc3.keypair.encStep3"),
            encStep4: t("mc3.keypair.encStep4"),
            sigStep1: t("mc3.keypair.sigStep1"),
            sigStep2: t("mc3.keypair.sigStep2"),
            sigStep3: t("mc3.keypair.sigStep3"),
            sigStep4: t("mc3.keypair.sigStep4"),
            nextStep: t("mc3.keypair.next"),
            reset: t("mc3.keypair.reset"),
            encryptSummary: t("mc3.keypair.encSummary"),
            signSummary: t("mc3.keypair.sigSummary"),
          }}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard front={t("mc3.fc.symmetric.front")} back={t("mc3.fc.symmetric.back")} />
          <FlashCard front={t("mc3.fc.asymmetric.front")} back={t("mc3.fc.asymmetric.back")} />
        </div>
        <MiniQuiz
          question={t("mc3.quiz2.q")}
          options={[
            { label: "Ambas usan una sola clave.", value: "a" },
            { label: t("mc3.quiz2.opt_b"), value: "b" },
            { label: "No hay diferencia.", value: "c" },
            { label: "Solo la asimétrica es segura.", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc3.quiz2.a")}
          onCorrect={handleComplete}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
