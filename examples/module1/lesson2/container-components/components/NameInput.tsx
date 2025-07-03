type NameInputProps = {
  name: string;
  setName: (name: string) => void;
};

export function NameInput({ name, setName }: NameInputProps) {
  return (
    <label className="flex flex-col">
      Name
      <input
        className="border h-8 mt-1 indent-2 rounded-md"
        type="text"
        placeholder="Rick Sanchez..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </label>
  );
}
