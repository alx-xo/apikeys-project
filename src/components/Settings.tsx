import { PageHeader } from "./PageHeader";
import { PageSection } from "./PageSection";
import { CreateAPIKeyButton } from "./CreateApiKeyButton";
import { ApiKeyTable } from "./ApiKeyTable";
import { InputGroup } from "../ui/InputGroup";
import { ApiKeyProvider } from "../hooks/useApiKey";

export const Settings = () => {
  return (
    <div>
      <PageHeader title="Settings" />
      <PageSection title="Personal Information" description="Manage your personal information">
        <div className="flex flex-col gap-6 pb-4">
          <InputGroup label="Name" name="full-name" type="text" defaultValue="Alex Martin" />
          <InputGroup label="Email" name="email" type="text" defaultValue="alex@zombo.com" />
        </div>
      </PageSection>
      <ApiKeyProvider>
        <PageSection
          title="API Keys"
          description="Manage your API Keys"
          actions={<CreateAPIKeyButton />}
        >
          <ApiKeyTable />
        </PageSection>
      </ApiKeyProvider>
    </div>
  );
};
