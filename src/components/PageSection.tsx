type PageSectionProps = {
  title: string;
  description: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
};

export const PageSection = (props: PageSectionProps) => {
  const { title, description, actions, children } = props;

  return (
    <div className="w-full px-16 py-12 border-t border-clay-700 flex flex-col gap-8">
      <div className="flex flex-row justify-between max-w-5xl w-full mx-auto">
        <div>
          <h2 className="text-2xl text-clay-200 font-normal">{title}</h2>
          <p className="text-clay-400">{description}</p>
        </div>

        {actions && <div>{actions}</div>}
      </div>

      <div className="max-w-5xl w-full mx-auto">{children}</div>
    </div>
  );
};
