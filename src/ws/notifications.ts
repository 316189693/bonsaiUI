export type NotificationMsg = { type: string; payload: string }

export function connectNotifications(onMsg: (m: NotificationMsg) => void) {
  const url = import.meta.env.VITE_WS_URL
  const ws = new WebSocket(url)

  ws.onmessage = (ev) => {
    try {
      const m = JSON.parse(ev.data)
      onMsg(m)
    } catch {
      // ignore
    }
  }

  return ws
}
