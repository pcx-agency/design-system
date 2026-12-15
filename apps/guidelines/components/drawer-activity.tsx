import { drawerActivity } from "./drawer-data";
import { RowWords, ScreenList, ScreenRow } from "./screen";

// The body of a drawer of project activity: each change with who made it under it, and the day
// at the end, on the middle line of the two, with a dashed line between them. The person stands
// under the change, not beside it, so a drawer at the side of a phone keeps each on one line.
export const DrawerActivity = function DrawerActivity() {
  return (
    <ScreenList hasLineAbove={false}>
      {drawerActivity.map((entry) => (
        <ScreenRow key={entry.change}>
          <RowWords name={entry.change} detail={entry.person} />
          <span className="shrink-0 text-small text-muted-ink">
            {entry.day}
          </span>
        </ScreenRow>
      ))}
    </ScreenList>
  );
};
