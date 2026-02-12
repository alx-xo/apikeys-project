import { useApiKey } from "../hooks/useApiKey";
import { formatDate } from "../lib/formatDate";
import { DeleteApiKeyButton } from "./DeleteApiKeyButton";

export const ApiKeyTable = () => {
  const { apiKeys, loading } = useApiKey();

  return (
    <div className="overflow-hidden outline-1 -outline-offset-1 outline-white/10 rounded-sm">
      {loading ? (
        <p className="text-base p-8 text-center">Loading...</p>
      ) : apiKeys.length === 0 ? (
        <p className="text-base p-8 flex justify-between">
          <span>Create an API Key to connect your apps.</span>{" "}
          <a href="#" className="underline">
            API Keys documentation ↗
          </a>
        </p>
      ) : (
        <table className="relative min-w-full divide-y divide-white/15">
          <thead className="bg-clay-800/75">
            <tr>
              <th
                scope="col"
                className="py-3.5 pr-3 pl-4 text-left text-md font-semibold text-clay-300 sm:pl-6"
              >
                Name
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-md font-semibold text-clay-300">
                Key
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-md font-semibold text-clay-300">
                Created
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-md font-semibold text-clay-300">
                Last Used
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-md font-semibold text-clay-300">
                <span className="sr-only">Revoke</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 bg-clay-800/10">
            {apiKeys.map((apiKey) => {
              return (
                <tr key={apiKey.id} className="hover:bg-clay-400/10 transition-colors duration-200">
                  <td className="py-4 pr-3 pl-4 text-md font-normal whitespace-nowrap text-white">
                    {apiKey.name}
                  </td>
                  <td className="px-3 py-4 text-md whitespace-nowrap text-white-400">
                    {apiKey.key.substring(0, 16) + "..."}
                  </td>
                  <td className="px-3 py-4 text-md whitespace-nowrap text-white-400">
                    {formatDate(apiKey.createdAt)}
                  </td>
                  <td className="px-3 py-4 text-md whitespace-nowrap text-white-400">
                    {apiKey.lastUsedAt ? formatDate(apiKey.lastUsedAt) : "Never"}
                  </td>
                  <td className="py-4 pr-4 pl-3 text-right text-md font-normal whitespace-nowrap">
                    <DeleteApiKeyButton apiKey={apiKey} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};
