import { useCallback } from "react"
import { useNotification } from "../../components/notifications/useNotification"
import {
  verificarAdmin,
  obtenerUsuariosGenerales,
  obtenerUsuarioGeneral,
  insertarUsuarioGeneral,
  actualizarUsuarioGeneral,
  eliminarUsuarioGeneral
} from "../../api/usuarios_generales.api"
import { LoginAdminAPI, UsuarioGeneralAPI } from "../../types/usuariosGenerales"

export const useUsuariosGenerales = () => {

  const { success, error: showError, info } = useNotification()

  // ==========================================
  // LOGIN ADMIN
  // ==========================================

  const loginAdmin = useCallback(async (data: LoginAdminAPI) => {

    try {

      info("Verificando acceso...")

      const res: any = await verificarAdmin(data)

      if (!res?.exito) {
        showError(res?.mensaje || "Usuario o contraseña incorrectos.")
        return res
      }

      // Guardar el token de admin (rol=admin) para que las llamadas de
      // aprovisionamiento (crearbase, usuariosgenerales) pasen [SoloAdmin].
      // El admin no opera sobre un tenant: se limpia X-Empresa.
      localStorage.setItem("token", res?.data?.token || "")
      localStorage.setItem("rol", "admin")
      localStorage.removeItem("empresa")

      success(res?.mensaje || "Acceso correcto.")

      return res

    } catch (err: any) {

      showError(err?.message || "Error verificando acceso.")
      throw err

    }

  }, [info, success, showError])

  // ==========================================
  // OBTENER TODOS
  // ==========================================

  const getUsuarios = useCallback(async () => {

    try {

      const res: any = await obtenerUsuariosGenerales()

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudieron obtener los usuarios.")
      }

      return res

    } catch (err: any) {

      showError(err?.message || "Error obteniendo usuarios.")
      throw err

    }

  }, [showError])

  // ==========================================
  // OBTENER UNO
  // ==========================================

  const getUsuario = useCallback(async (id: number) => {

    try {

      const res: any = await obtenerUsuarioGeneral(id)

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo obtener el usuario.")
      }

      return res

    } catch (err: any) {

      showError(err?.message || "Error obteniendo usuario.")
      throw err

    }

  }, [showError])

  // ==========================================
  // CREAR
  // ==========================================

  const crearUsuario = useCallback(async (data: UsuarioGeneralAPI) => {

    try {

      info("Creando usuario...")

      const res: any = await insertarUsuarioGeneral(data)

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo crear el usuario.")
        return res
      }

      success(res?.mensaje || "Usuario creado correctamente.")

      return res

    } catch (err: any) {

      showError(err?.message || "Error creando usuario.")
      throw err

    }

  }, [info, success, showError])

  // ==========================================
  // EDITAR
  // ==========================================

  const editarUsuario = useCallback(async (data: UsuarioGeneralAPI) => {

    try {

      info("Actualizando usuario...")

      const res: any = await actualizarUsuarioGeneral(data)

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo actualizar el usuario.")
        return res
      }

      success(res?.mensaje || "Usuario actualizado correctamente.")

      return res

    } catch (err: any) {

      showError(err?.message || "Error actualizando usuario.")
      throw err

    }

  }, [info, success, showError])

  // ==========================================
  // ELIMINAR
  // ==========================================

  const borrarUsuario = useCallback(async (id: number) => {

    try {

      info("Eliminando usuario...")

      const res: any = await eliminarUsuarioGeneral(id)

      if (!res?.exito) {
        showError(res?.mensaje || "No se pudo eliminar el usuario.")
        return res
      }

      success(res?.mensaje || "Usuario eliminado correctamente.")

      return res

    } catch (err: any) {

      showError(err?.message || "Error eliminando usuario.")
      throw err

    }

  }, [info, success, showError])

  return {
    loginAdmin,
    getUsuarios,
    getUsuario,
    crearUsuario,
    editarUsuario,
    borrarUsuario
  }

}
