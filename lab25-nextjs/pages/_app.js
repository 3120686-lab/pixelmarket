import { useRef } from "react";
import { Provider } from "react-redux";
import { createAppStore } from "../store";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  const storeRef = useRef(null);
  if (storeRef.current === null) storeRef.current = createAppStore();
  return (
    <Provider store={storeRef.current}>
      <Component {...pageProps} />
    </Provider>
  );
}
