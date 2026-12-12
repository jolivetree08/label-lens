"use cache";
import { getLabels } from "@/lib/labels";
import FavouriteButton from "./favourite-button";

export default async function LabelsList() {
  const labels = await getLabels();
  return (
    <ul>
      {labels.map((label) => (
        <li key={label.id}>
          <strong>{label.brandName}</strong> - {label.genericName} -{" "}
          {label.manufacturer}
          {label.sections.boxed_warning && (
            <span className="ml-2 rounded bg-red-600 px-2 text-xs text-white">
              Boxed warning
            </span>
          )}
          <span className="ml-2">
            <FavouriteButton id={label.id} />
          </span>
        </li>
      ))}
    </ul>
  );
}
