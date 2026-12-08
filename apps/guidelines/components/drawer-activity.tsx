import { drawerActivity } from "./drawer-data";

// The body of a drawer of project activity: each change with who made it under it, and the day
// at the end, on the middle line of the two, with a dashed line between them. The person stands
// under the change, not beside it, so a drawer at the side of a phone keeps each on one line.
export const DrawerActivity = function DrawerActivity() {
  return (
    <ul className="dash-between">
      {drawerActivity.map((entry) => (
        <li
          key={entry.change}
          className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <p className="text-body text-ink">{entry.change}</p>
            <p className="text-small text-muted-ink">{entry.person}</p>
          </div>
          <span className="shrink-0 text-small text-muted-ink">
            {entry.day}
          </span>
        </li>
      ))}
    </ul>
  );
};
