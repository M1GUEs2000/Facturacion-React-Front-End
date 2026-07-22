export const getSession = () => {

  return {
    empresa: localStorage.getItem("empresa") || "",
    usuario: localStorage.getItem("usuario") || "",
    ip: localStorage.getItem("ip") || ""
  };

};