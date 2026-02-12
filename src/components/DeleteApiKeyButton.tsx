import { XCircleIcon } from "@heroicons/react/20/solid";
import type { ApiKey } from "../types/apiKey";
import { useDeleteApiKey } from "../hooks/useApiKey";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeading, DialogFooter, DialogClose } from "../ui/Dialog";
import { Button } from "../ui/Button";

type DeleteApiKeyButtonProps = {
  apiKey: ApiKey;
};

export const DeleteApiKeyButton = (props: DeleteApiKeyButtonProps) => {
  const { apiKey } = props;

  const [open, setOpen] = useState(false);

  const { deleteApiKey, loading } = useDeleteApiKey();

  const toggleDialog = () => {
    setOpen(!open);
  };

  return (
    <>
      <a
        href="#"
        className="text-red-400/50 hover:text-red-400 transition-colors duration-200"
        title="Revoke API Key"
        onClick={() => toggleDialog()}
      >
        <XCircleIcon className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Revoke API Key, {apiKey.name}</span>
      </a>

      <Dialog open={open} onOpenChange={toggleDialog}>
        <DialogContent className="mt-32 mx-auto bg-clay-800 p-12 max-w-xl w-full rounded-sm">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await deleteApiKey(apiKey.id);
              toggleDialog();
            }}
            className="flex flex-col gap-8"
          >
            <DialogHeading className="text-2xl text-clay-400 font-normal">
              Revoke API Key
            </DialogHeading>

            <p className="text-clay-200">
              The API key <span className="font-mono text-clay-400">{apiKey.name}</span> will
              immediately be disabled. API requests made using this key will be rejected, which
              could cause any systems still depending on it to break
            </p>

            <DialogFooter>
              <DialogClose variant="secondary" type="button">
                Cancel
              </DialogClose>
              <Button type="submit" loading={loading}>
                Revoke API Key
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
