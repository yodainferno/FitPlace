'use client';

import { useActionState, useId, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { saveWorkingHoursAction } from '../api/save-working-hours-action';
import { initialEditWorkingHoursState } from '../model/working-hours-schema';

type EditWorkingHoursFormProps = { id: string; workingHours: string };

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? 'Сохраняем…' : 'Сохранить'}
    </button>
  );
}

export function EditWorkingHoursForm({
  id,
  workingHours,
}: EditWorkingHoursFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveWorkingHoursAction,
    initialEditWorkingHoursState,
  );
  const [draftWorkingHours, setDraftWorkingHours] = useState(workingHours);
  const formId = useId();
  const workingHoursErrorId = `${formId}-working-hours-error`;

  return (
    <form
      action={formAction}
      aria-label="Редактирование места"
      aria-busy={isPending}
      className="space-y-4"
    >
      <input type="hidden" name="id" value={id} />
      <label className="block space-y-2">
        <span className="text-sm font-medium">Рабочие часы</span>
        <textarea
          name="working-hours"
          value={draftWorkingHours}
          onChange={(event) => setDraftWorkingHours(event.target.value)}
          readOnly={isPending}
          rows={5}
          aria-invalid={Boolean(state.fieldErrors?.workingHours?.length)}
          aria-describedby={
            state.fieldErrors?.workingHours?.length
              ? workingHoursErrorId
              : undefined
          }
          className="w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>
      {state.fieldErrors?.workingHours?.length ? (
        <p id={workingHoursErrorId} className="text-sm text-destructive">
          {state.fieldErrors.workingHours.join('. ')}
        </p>
      ) : null}
      {state.message ? (
        <p
          role={state.status === 'error' ? 'alert' : 'status'}
          className="text-sm"
        >
          {state.message}
        </p>
      ) : null}
      <SaveButton />
    </form>
  );
}
