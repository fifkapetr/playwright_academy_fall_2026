export const getCurrentEnv = () => {
  return process.env.APP_ENV || "TEST";
};

export const getEnvData = () => {
  const env = getCurrentEnv();
  let envData = {
    tegbFrontendUrl: "",
  };

  switch (env.toLowerCase()) {
    case "test":
      envData = {
        tegbFrontendUrl: "https://tegb-frontend-88542200c6db.herokuapp.com/",
      };
      break;
    case "prod":
      envData = {
        tegbFrontendUrl: "https://tredgate.com/pmtool",
      };
      break;
  }
  return envData;
};
