import { type State, type TripStatus, uid } from "./model"
export const normalize = (s: string) =>
  s.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .toLowerCase()
    .trim()
export const dayNow = () => new Date().toLocaleDateString("en-CA")
export function tripChange(
  s: State,
  id: string,
  action: "hide" | "restore" | "cancel",
  reason: string,
): State {
  const trip = s.trips.find((t) => t.id === id)
  if (!trip) return s
  let next: TripStatus
  if (action === "hide") next = "HIDDEN"
  else if (action === "cancel") next = "CANCELLED"
  else {
    const previous = trip.previousState || "DRAFT"
    next = ["OPEN", "FULL"].includes(previous)
      ? trip.memberIds.length >= trip.capacity
        ? "FULL"
        : "OPEN"
      : previous
  }
  const pending = s.requests.filter(
    (r) => r.tripId === id && r.status === "PENDING",
  )
  const recipients = [
    ...new Set([...trip.memberIds, ...pending.map((r) => r.userId)]),
  ]
  return {
    ...s,
    trips: s.trips.map((t) =>
      t.id === id
        ? {
            ...t,
            state: next,
            previousState: action === "hide" ? t.state : undefined,
            moderationReason: reason,
          }
        : t,
    ),
    requests:
      action === "restore"
        ? s.requests
        : s.requests.map((r) =>
            r.tripId === id && r.status === "PENDING"
              ? { ...r, status: "CANCELLED" }
              : r,
          ),
    notices: [
      ...s.notices,
      ...recipients.map((userId) => ({
        id: uid(),
        userId,
        title:
          action === "hide"
            ? "Chuyến đi tạm ẩn"
            : action === "cancel"
              ? "Chuyến đi đã hủy"
              : "Chuyến đi được khôi phục",
        text: `${trip.title}. ${reason}`,
        route: `/trips/${id}`,
        read: false,
        date: dayNow(),
      })),
    ],
  }
}
export function reportTarget(s: State, target: string) {
  const [kind, id] = target.split(":")
  if (kind === "POST") {
    const p = s.posts.find((p) => p.id === id)
    return {
      kind,
      id,
      title: p?.title || "Bài viết không còn tồn tại",
      route: `/admin/posts/${id}`,
      exists: !!p,
    }
  }
  if (kind === "TRIP") {
    const t = s.trips.find((t) => t.id === id)
    return {
      kind,
      id,
      title: t?.title || "Chuyến đi không còn tồn tại",
      route: `/admin/trips/${id}`,
      exists: !!t,
    }
  }
  const u = s.accounts.find((a) => a.id === id)
  return {
    kind: "USER",
    id,
    title: u?.email || "Tài khoản không còn tồn tại",
    route: `/admin/users/${id}`,
    exists: !!u,
  }
}
