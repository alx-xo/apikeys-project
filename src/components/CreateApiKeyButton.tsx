import { useState } from "react";

import { Dialog, DialogContent, DialogHeading, DialogClose, DialogFooter } from "../ui/Dialog";
import { Button } from "../ui/Button";
import { InputGroup } from "../ui/InputGroup";
import { tw } from "../utils/tw";
import { useCreateApiKey } from "../hooks/useApiKey";

export const CreateAPIKeyButton = () => {
  const [open, setOpen] = useState(false);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { createApiKey, loading } = useCreateApiKey();

  const toggleDialog = () => {
    setOpen(!open);
    setError(null);
    setApiKey(null);
  };

  const handleSubmit = async (formData: FormData) => {
    const keyName = ((formData.get("api-key-name") as string) || "").trim();
    setError(null);

    if (!keyName) {
      setError("Please enter a name for the API Key");
      return;
    }

    try {
      const data = await createApiKey({ name: keyName });
      if (data && data.name === keyName) {
        setApiKey(data.key);
      }
    } catch (err) {
      console.log(err);
      setError("Failed to create API Key");
    }
  };

  return (
    <>
      <Button onClick={toggleDialog}>Create API Key</Button>
      <Dialog open={open} onOpenChange={toggleDialog}>
        <DialogContent className="mt-32 mx-auto bg-clay-800 p-12 min-w-xl rounded-sm">
          {!apiKey ? (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                await handleSubmit(formData);
              }}
              className="flex flex-col gap-8"
            >
              <DialogHeading className="text-2xl text-clay-400 font-normal">
                Create API Key
              </DialogHeading>

              <InputGroup
                label="Key Name"
                name="api-key-name"
                type="text"
                description="Give your API key a descriptive name."
                error={error}
              />

              <DialogFooter>
                <DialogClose variant="secondary" type="button">
                  Cancel
                </DialogClose>
                <Button type="submit" loading={loading} onSubmit={(e) => e.preventDefault()}>
                  Create API Key
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col gap-8">
              <DialogHeading className="text-2xl text-clay-400 font-normal">
                Save your API Key
              </DialogHeading>

              <div className="flex flex-col gap-8">
                <p className="text-clay-400">
                  Keep a record of the key below. You won’t be able to view it again.
                </p>
                <textarea
                  readOnly
                  rows={4}
                  value={apiKey}
                  className={tw(
                    "block w-full rounded-sm bg-clay-950 p-4 text-base text-white",
                    "outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-clay-400",
                  )}
                />
              </div>

              <DialogFooter>
                <DialogClose variant="secondary">Close</DialogClose>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
