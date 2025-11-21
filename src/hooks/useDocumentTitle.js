import { useEffect } from "react";

function useDocumentTitle(title) { // Tp jour 3 - Exo 3
    useEffect(() => {
        document.title = title;
    }, [title]);
}
export default useDocumentTitle;