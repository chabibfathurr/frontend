import { Helmet } from "react-helmet-async";
import favicon from "@/assets/favicon.ico";

const Meta = () => {
  return (
    <>
      <Helmet>
        <title>{import.meta.env.VITE_PAGE_TITLE}</title>
        <meta
          name="description"
          content={import.meta.env.VITE_PAGE_DESCRIPTION}
        />
        <link rel="icon" href={favicon} />
      </Helmet>
    </>
  );
};
export default Meta;
