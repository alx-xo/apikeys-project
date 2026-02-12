export type PageHeaderProps = {
  title: string;
};

export const PageHeader = ({ title }: PageHeaderProps) => {
  return (
    <header className="w-full sticky top-0 bg-clay-950/20 px-16 py-12">
      <div className="max-w-5xl w-full mx-auto">
        <h1 className="text-4xl text-clay-400 font-normal ">{title}</h1>
      </div>
    </header>
  );
};
