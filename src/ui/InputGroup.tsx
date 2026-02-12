import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { tw } from "../utils/tw";

type InputGroupProps = {
  label: string;
  description?: string;
  name: string;
  type: string;
  error?: string | null;
  defaultValue?: string;
};

export const InputGroup = (props: InputGroupProps) => {
  const { label, description, name, type, error, ...inputProps } = props;

  return (
    <div>
      <label htmlFor="email" className="block text-lg font-normal text-clay-200">
        {label}
      </label>
      {description && <p className="text-clay-200/80 text-md">{description}</p>}
      <div className="mt-3">
        <input
          name={name}
          type={type}
          className={tw(
            "block w-full rounded-sm bg-clay-200/5 px-4 py-3 text-base text-clay-200",
            "outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-clay-400",
            {
              "border-red-300": error !== null,
            },
          )}
          {...inputProps}
        />
      </div>
      {error && (
        <div className="mt-3 flex items-center gap-2 px-4 py-3 text-sm bg-red-500/10 border-red-600 border text-white rounded-sm">
          <ExclamationTriangleIcon className="w-5 h-5" />
          {error}
        </div>
      )}
    </div>
  );
};
