'use client';

import { useActionState, useId, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { savePlaceAction } from '../api/save-place-action';
import { initialEditPlaceState } from '../model/edit-place-schema';

type EditPlaceFormProps = { id: string; name: string; description: string };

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

export function EditPlaceForm({ id, name, description }: EditPlaceFormProps) {
  const [state, formAction, isPending] = useActionState(
    savePlaceAction,
    initialEditPlaceState,
  );
  const [draftName, setDraftName] = useState(name);
  const [draftDescription, setDraftDescription] = useState(description);
  const formId = useId();
  const nameErrorId = `${formId}-name-error`;
  const descriptionErrorId = `${formId}-description-error`;

  return (
    <form
      action={formAction}
      aria-label="Редактирование места"
      aria-busy={isPending}
      className="space-y-4"
    >
      <input type="hidden" name="id" value={id} />
      <label className="block space-y-2">
        <span className="text-sm font-medium">Название</span>
        <input
          name="name"
          type="text"
          value={draftName}
          onChange={(event) => setDraftName(event.target.value)}
          readOnly={isPending}
          aria-invalid={Boolean(state.fieldErrors?.name?.length)}
          aria-describedby={
            state.fieldErrors?.name?.length ? nameErrorId : undefined
          }
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>
      {state.fieldErrors?.name?.length ? (
        <p id={nameErrorId} className="text-sm text-destructive">
          {state.fieldErrors.name.join('. ')}
        </p>
      ) : null}
      <label className="block space-y-2">
        <span className="text-sm font-medium">Описание</span>
        <textarea
          name="description"
          value={draftDescription}
          onChange={(event) => setDraftDescription(event.target.value)}
          readOnly={isPending}
          rows={5}
          aria-invalid={Boolean(state.fieldErrors?.description?.length)}
          aria-describedby={
            state.fieldErrors?.description?.length
              ? descriptionErrorId
              : undefined
          }
          className="w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-primary"
        />
      </label>
      {state.fieldErrors?.description?.length ? (
        <p id={descriptionErrorId} className="text-sm text-destructive">
          {state.fieldErrors.description.join('. ')}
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
