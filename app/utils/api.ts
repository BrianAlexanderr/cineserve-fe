import {AUTH_API_URL} from "~/utils/constant";

export const api = {
  async request<T>(url: string, options: any = {}) {
    const client = useSupabaseClient()

    const { data: { session } } = await client.auth.getSession()

    const headers: Record<string, string> = {
      ...options.headers,
    }

    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`
    }

    try {
      return await $fetch<T>(url, {
        baseURL: AUTH_API_URL,
        ...options,
        headers,
      })
    } catch (error: any) {
      if (error.response?.status === 401) {
        await client.auth.signOut()
        if (import.meta.client) navigateTo('/login')
      }
      throw error
    }
  },

  get<T>(url: string, query?: Record<string, any>) {
    return this.request<T>(url, { method: 'GET', query })
  },

  post<T, B = any>(url: string, body?: B) {
    return this.request<T>(url, { method: 'POST', body })
  },

  put<T, B = any>(url: string, body?: B) {
    return this.request<T>(url, { method: 'PUT', body })
  },

  delete<T>(url: string) {
    return this.request<T>(url, { method: 'DELETE' })
  }
}
