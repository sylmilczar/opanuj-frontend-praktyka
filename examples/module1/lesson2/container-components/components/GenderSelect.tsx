type GenderSelectProps = {
  gender: string;
  setGender: (gender: string) => void;
};

export function GenderSelect({ gender, setGender }: GenderSelectProps) {
  return (
    <label className="flex flex-col">
      Gender
      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
        className="border h-8 mt-1 rounded-md"
      >
        <option value="">Any Gender</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
        <option value="genderless">Genderless</option>
        <option value="unknown">Unknown</option>
      </select>
    </label>
  );
}
