export default function LanguageDropdown({ language, onChange }) {
  return (
    <div className="absolute top-4 right-4 z-50">
      <select
        value={language}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-200 dark:bg-gray-800 text-sm text-black dark:text-white px-3 py-1 rounded focus:outline-none"
      >
        <option value="es-ES">es-ES</option>
        <option value="en-US">en-US</option>
      </select>
    </div>
  );
}
