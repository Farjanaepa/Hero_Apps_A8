import React from "react";
import { useNavigation } from "react-router";
import LoadingSpinner from "../Component/LoadingSpinner";

const PageLoader = ({ children }) => {
  const navigation = useNavigation();

  if (navigation.state === "loading") {
    return (
      <div className="flex justify-center items-center h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  return <>{children}</>;
};

export default PageLoader;
