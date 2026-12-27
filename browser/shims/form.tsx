import type { FormEvent, FormHTMLAttributes } from "react";
import { navigate } from "../router";

type Props = Omit<FormHTMLAttributes<HTMLFormElement>, "action"> & {
  action: string;
};

/** Search and filter forms: the fields become the address. */
export default function Form({ action, ...rest }: Props) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { submitter } = event.nativeEvent as SubmitEvent;
    const query = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget, submitter)) {
      if (typeof value === "string") query.append(name, value);
    }
    void navigate(`${action}?${query}`);
  }
  return <form {...rest} onSubmit={submit} />;
}
