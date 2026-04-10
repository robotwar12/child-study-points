"use client";

import { useMemo, useRef, useState } from "react";

import { AddChildSheet } from "@/components/add-child-sheet";
import { ChildSelector } from "@/components/child-selector";
import { PageHeader } from "@/components/page-header";
import { PointForm } from "@/components/point-form";
import { PointHistoryList } from "@/components/point-history-list";
import { PointsHeroCard } from "@/components/points-hero-card";
import {
  defaultPointFormValues,
  defaultSelectedChildId,
  initialChildren,
  initialPointHistories,
} from "@/lib/mock-data";
import {
  getChildPointHistories,
  getTotalPoints,
  normalizePointAmount,
} from "@/lib/point-utils";
import type { PointFormMode, PointFormValues } from "@/types/point";

export default function Home() {
  const formSectionRef = useRef<HTMLDivElement | null>(null);
  const [children, setChildren] = useState(initialChildren);
  const [selectedChildId, setSelectedChildId] = useState(defaultSelectedChildId);
  const [pointHistories, setPointHistories] = useState(initialPointHistories);
  const [isAddChildSheetOpen, setIsAddChildSheetOpen] = useState(false);
  const [newChildName, setNewChildName] = useState("");
  const [formMode, setFormMode] = useState<PointFormMode>("earn");
  const [editingHistoryId, setEditingHistoryId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<PointFormValues>(
    defaultPointFormValues,
  );

  const selectedChild =
    children.find((child) => child.id === selectedChildId) ?? children[0];
  const selectedHistories = useMemo(
    () => getChildPointHistories(pointHistories, selectedChild?.id ?? ""),
    [pointHistories, selectedChild?.id],
  );
  const totalPoints = getTotalPoints(selectedHistories);
  const editingHistory =
    pointHistories.find((history) => history.id === editingHistoryId) ?? null;

  function resetForm() {
    setFormMode("earn");
    setEditingHistoryId(null);
    setFormValues(defaultPointFormValues);
  }

  function handleChangeFormValue(
    key: keyof PointFormValues,
    value: string,
  ) {
    setFormValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleSubmit() {
    const trimmedDescription = formValues.description.trim();
    const parsedAmount = Number(formValues.amount);

    if (!selectedChild?.id || !trimmedDescription || !parsedAmount) {
      return;
    }

    const nextAmount = normalizePointAmount(parsedAmount, formMode);
    const nextDate = new Date(`${formValues.date}T12:00:00+09:00`).toISOString();

    if (editingHistoryId) {
      setPointHistories((current) =>
        current.map((history) =>
          history.id === editingHistoryId
            ? {
                ...history,
                date: nextDate,
                amount: nextAmount,
                description: trimmedDescription,
              }
            : history,
        ),
      );
      resetForm();
      return;
    }

    setPointHistories((current) => [
      {
        id: `history-${Date.now()}`,
        childId: selectedChild.id,
        date: nextDate,
        amount: nextAmount,
        description: trimmedDescription,
      },
      ...current,
    ]);
    resetForm();
  }

  function handleEdit(historyId: string) {
    const targetHistory = pointHistories.find((history) => history.id === historyId);

    if (!targetHistory) {
      return;
    }

    setEditingHistoryId(historyId);
    setFormMode(targetHistory.amount >= 0 ? "earn" : "spend");
    setFormValues({
      date: targetHistory.date.slice(0, 10),
      description: targetHistory.description,
      amount: String(Math.abs(targetHistory.amount)),
    });

    requestAnimationFrame(() => {
      formSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function handleDelete(historyId: string) {
    setPointHistories((current) =>
      current.filter((history) => history.id !== historyId),
    );

    if (editingHistoryId === historyId) {
      resetForm();
    }
  }

  function handleOpenAddChildSheet() {
    setNewChildName("");
    setIsAddChildSheetOpen(true);
  }

  function handleCloseAddChildSheet() {
    setIsAddChildSheetOpen(false);
    setNewChildName("");
  }

  function handleAddChild() {
    const trimmedName = newChildName.trim();

    if (!trimmedName) {
      return;
    }

    const nextChild = {
      id: `child-${Date.now()}`,
      name: trimmedName,
    };

    setChildren((current) => [...current, nextChild]);
    setSelectedChildId(nextChild.id);
    resetForm();
    handleCloseAddChildSheet();
  }

  return (
    <div className="min-h-screen bg-surface text-foreground">
      <PageHeader title="부모 관리" />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-4 pb-10 pt-20">
        <ChildSelector
          childList={children}
          pointHistories={pointHistories}
          selectedChildId={selectedChildId}
          onSelectChild={(childId) => {
            setSelectedChildId(childId);
            resetForm();
          }}
        />

        <PointsHeroCard
          child={selectedChild}
          totalPoints={totalPoints}
          onAddChild={handleOpenAddChildSheet}
        />

        <div ref={formSectionRef}>
          <PointForm
            formMode={formMode}
            editingHistoryId={editingHistoryId}
            editingDescription={editingHistory?.description}
            formValues={formValues}
            onChangeMode={setFormMode}
            onChangeFormValue={handleChangeFormValue}
            onSubmit={handleSubmit}
            onCancelEdit={resetForm}
          />
        </div>

        <PointHistoryList
          histories={selectedHistories}
          editingHistoryId={editingHistoryId}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>

      <AddChildSheet
        isOpen={isAddChildSheetOpen}
        childName={newChildName}
        onChangeChildName={setNewChildName}
        onClose={handleCloseAddChildSheet}
        onSubmit={handleAddChild}
      />
    </div>
  );
}
