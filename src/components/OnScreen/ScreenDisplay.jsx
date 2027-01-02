import SearchEngine from "../Search/SearchEngine";
import PopUp from "./PopUp";
import RequestList from "./RequestList";

export default function ScreenDisplay() {
  return (
    <>
      <SearchEngine />
      <PopUp />
      <RequestList />
    </>
  );
}
