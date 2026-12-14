import { useEffect, useState } from "react"

import { useStore } from "./context"

import {
  isAdmin,
  person,
  dateLabel,
  uid,
  type LocationRecord,
} from "./model"

import {
  Action,
  Confirm,
  Empty,
  ErrorBanner,
  Field,
  Link,
  Modal,
  Panel,
  navigate,
} from "./ui"

import { AdminTitle, ModerationDialog, StatusBadge } from "./AdminCommon"

import { normalize, dayNow, tripChange, reportTarget } from "./admin-model"

export function LocationDetailAdmin({ id }: { id: string }) {
  const { state, setState, notify } = useStore()
  const [confirm, setConfirm] = useState(false)
  const l = state.locations.find((l) => l.id === id)
  if (!l)
    return (
      <Empty title="Không tìm thấy địa điểm">
        <Link to="/admin/locations">Về danh sách</Link>
      </Empty>
    )
  return (
    <>
      <div className="wa-back">
        <Link to="/admin/locations">← Danh sách địa điểm</Link>
      </div>
      <AdminTitle
        eyebrow="THÔNG TIN ĐIỂM ĐẾN"
        title={l.name}
        description={`${l.province} · ${l.region}`}
      >
        <Link to={`/admin/locations/${id}/edit`} button>
          Chỉnh sửa địa điểm
        </Link>
      </AdminTitle>
      <div className="wa-detail-grid">
        <Panel>
          <img className="wa-content-cover" src={l.image} alt={l.name} />
          <h2>Giới thiệu</h2>
          <p>{l.description}</p>
          <dl className="wr-facts">
            <dt>Loại hoạt động</dt>
            <dd>{l.activity}</dd>
            <dt>Độ khó</dt>
            <dd>{l.level}</dd>
            <dt>Vĩ độ</dt>
            <dd>{l.latitude ?? "Chưa cung cấp"}</dd>
            <dt>Kinh độ</dt>
            <dd>{l.longitude ?? "Chưa cung cấp"}</dd>
            <dt>Cập nhật gần nhất</dt>
            <dd>{l.updatedAt ? dateLabel(l.updatedAt) : "Chưa có dữ liệu"}</dd>
          </dl>
        </Panel>
        <Panel title="Trạng thái sử dụng">
          <StatusBadge status={l.active ? "ACTIVE" : "HIDDEN"} />
          <p className="wa-margin">
            Địa điểm được tham chiếu bởi{" "}
            {state.trips.filter((t) => t.locationId === id).length} chuyến đi.
          </p>
          <p>
            Ẩn địa điểm sẽ gỡ khỏi danh sách khám phá và lựa chọn tạo chuyến
            mới. Các chuyến đã có và lịch sử được giữ lại.
          </p>
          {l.moderationReason && (
            <div className="wr-tip">Lý do gần nhất: {l.moderationReason}</div>
          )}
          <Action
            variant={l.active ? "secondary" : "primary"}
            onClick={() => setConfirm(true)}
          >
            {l.active ? "Ẩn địa điểm" : "Kích hoạt địa điểm"}
          </Action>
          {l.active && (
            <div className="wa-margin">
              <Link to={`/locations/${id}`}>Mở trang công khai →</Link>
            </div>
          )}
        </Panel>
      </div>
      {confirm && (
        <ModerationDialog
          title={l.active ? "Ẩn địa điểm?" : "Kích hoạt địa điểm?"}
          message={
            l.active
              ? "Địa điểm sẽ không được chọn cho chuyến đi mới. Dữ liệu tham chiếu được giữ lại."
              : "Địa điểm sẽ hiển thị và có thể được chọn khi tạo chuyến mới."
          }
          label={l.active ? "Ẩn địa điểm" : "Kích hoạt địa điểm"}
          danger={l.active}
          onClose={() => setConfirm(false)}
          onConfirm={(reason) => {
            setState((s) =>
              isAdmin(s)
                ? {
                    ...s,
                    locations: s.locations.map((x) =>
                      x.id === id
                        ? {
                            ...x,
                            active: !x.active,
                            updatedAt: dayNow(),
                            moderationReason: reason,
                          }
                        : x,
                    ),
                  }
                : s,
            )
            notify("Đã cập nhật trạng thái địa điểm.")
          }}
        />
      )}
    </>
  )
}

export function LocationEditor({ id }: { id?: string }) {
  const { state, setState, notify } = useStore()
  const old = state.locations.find((l) => l.id === id)

  const [form, setForm] = useState({
    name: old?.name || "",
    province: old?.province || "",
    region: old?.region || "Tây Bắc",
    level: old?.level || "Trung bình",
    activity: old?.activity || "Trekking",
    description: old?.description || "",
    note: old?.note || "",
    image: old?.image || "",
    latitude: old?.latitude?.toString() || "",
    longitude: old?.longitude?.toString() || "",
    active: old?.active ?? true,
  })

  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [dirty, setDirty] = useState(false),
    [cancel, setCancel] = useState(false)

  const set = (key: keyof typeof form, value: string | boolean) => {
    setForm((f) => ({ ...f, [key]: value }))
    setDirty(true)
  }

  useEffect(() => {
    if (!dirty) return
    const leave = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", leave)
    return () => window.removeEventListener("beforeunload", leave)
  }, [dirty])

  if (id && !old)
    return (
      <Empty title="Địa điểm không tồn tại">
        <Link to="/admin/locations">Về danh sách</Link>
      </Empty>
    )

  return (
    <>
      <div className="wa-back">
        <Link to="/admin/locations">← Danh sách địa điểm</Link>
      </div>
      <AdminTitle
        eyebrow="BIÊN TẬP ĐIỂM ĐẾN"
        title={id ? "Chỉnh sửa địa điểm" : "Thêm địa điểm"}
        description="Cung cấp nội dung rõ ràng và chỉ nhập tọa độ khi đã xác minh."
      />
      <form
        className="wa-editor"
        onSubmit={(e) => {
          e.preventDefault()
          setError("")
          if (
            !form.name.trim() ||
            !form.province.trim() ||
            !form.description.trim()
          ) {
            setError("Hãy nhập tên, tỉnh thành và mô tả địa điểm.")
            return
          }
          if (!form.image) {
            setError("Hãy thêm ảnh đại diện cho địa điểm.")
            return
          }
          if (!form.image.startsWith("data:image/")) {
            try {
              const u = new URL(form.image)
              if (!["https:", "http:"].includes(u.protocol)) throw Error()
            } catch {
              setError("Đường dẫn ảnh phải dùng http hoặc https.")
              return
            }
          }
          if ((form.latitude === "") !== (form.longitude === "")) {
            setError("Cần nhập cả vĩ độ và kinh độ, hoặc để trống cả hai.")
            return
          }
          const lat = form.latitude === "" ? undefined : Number(form.latitude),
            lng = form.longitude === "" ? undefined : Number(form.longitude)
          if (
            (lat !== undefined &&
              (!Number.isFinite(lat) || Math.abs(lat) > 90)) ||
            (lng !== undefined &&
              (!Number.isFinite(lng) || Math.abs(lng) > 180))
          ) {
            setError(
              "Tọa độ không hợp lệ: vĩ độ -90 đến 90, kinh độ -180 đến 180.",
            )
            return
          }
          if (
            state.locations.some(
              (l) =>
                l.id !== id &&
                normalize(l.name) === normalize(form.name) &&
                normalize(l.province) === normalize(form.province),
            )
          ) {
            setError("Địa điểm cùng tên và tỉnh thành đã tồn tại.")
            return
          }
          setBusy(true)
          setTimeout(() => {
            const next: LocationRecord = {
              ...old,
              ...form,
              id: id || uid(),
              name: form.name.trim(),
              province: form.province.trim(),
              description: form.description.trim(),
              className: old?.className || "",
              latitude: lat,
              longitude: lng,
              updatedAt: dayNow(),
            }
            setState((s) =>
              isAdmin(s)
                ? {
                    ...s,
                    locations: id
                      ? s.locations.map((l) => (l.id === id ? next : l))
                      : [...s.locations, next],
                  }
                : s,
            )
            setDirty(false)
            notify(id ? "Đã lưu địa điểm." : "Đã thêm địa điểm mới.")
            navigate(`/admin/locations/${next.id}`)
          }, 200)
        }}
      >
        <div className="wa-editor-grid">
          <Panel title="Thông tin địa điểm">
            <div className="wr-grid2">
              <Field label="Tên địa điểm *">
                <input
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                />
              </Field>
              <Field label="Tỉnh / thành phố *">
                <input
                  required
                  maxLength={80}
                  value={form.province}
                  onChange={(e) => set("province", e.target.value)}
                />
              </Field>
              <Field label="Khu vực">
                <select
                  value={form.region}
                  onChange={(e) => set("region", e.target.value)}
                >
                  {[
                    "Tây Bắc",
                    "Đông Bắc",
                    "Đồng bằng Bắc Bộ",
                    "Bắc Trung Bộ",
                    "Duyên hải Nam Trung Bộ",
                    "Tây Nguyên",
                    "Đông Nam Bộ",
                    "Tây Nam Bộ",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Field>
              <Field label="Độ khó">
                <select
                  value={form.level}
                  onChange={(e) => set("level", e.target.value)}
                >
                  {["Dễ", "Trung bình", "Khó"].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Loại hoạt động">
              <select
                value={form.activity}
                onChange={(e) => set("activity", e.target.value)}
              >
                {[
                  "Trekking",
                  "Cắm trại",
                  "Dã ngoại",
                  "Leo núi",
                  "Khám phá rừng",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field label="Giới thiệu *">
              <textarea
                required
                rows={6}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </Field>
            <Field label="Mô tả ngắn">
              <input
                maxLength={160}
                value={form.note}
                onChange={(e) => set("note", e.target.value)}
                placeholder="Một câu ngắn giới thiệu điểm đến"
              />
            </Field>
            <div className="wr-grid2">
              <Field label="Vĩ độ" hint="Tùy chọn; từ -90 đến 90.">
                <input
                  type="number"
                  step="any"
                  min={-90}
                  max={90}
                  value={form.latitude}
                  onChange={(e) => set("latitude", e.target.value)}
                />
              </Field>
              <Field label="Kinh độ" hint="Tùy chọn; từ -180 đến 180.">
                <input
                  type="number"
                  step="any"
                  min={-180}
                  max={180}
                  value={form.longitude}
                  onChange={(e) => set("longitude", e.target.value)}
                />
              </Field>
            </div>
          </Panel>
          <Panel title="Ảnh & trạng thái">
            {form.image ? (
              <img
                className="wa-editor-photo"
                src={form.image}
                alt="Ảnh đại diện đã chọn"
              />
            ) : (
              <div className="wa-photo-placeholder">
                <span>Chưa chọn ảnh</span>
              </div>
            )}
            <Field
              label="Tải ảnh đại diện"
              hint="JPG, PNG hoặc WebP. Tối đa 2 MB."
            >
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (!f) return
                  if (
                    f.size > 2 * 1024 * 1024 ||
                    !["image/jpeg", "image/png", "image/webp"].includes(f.type)
                  ) {
                    setError("Hãy chọn JPG, PNG hoặc WebP nhỏ hơn 2 MB.")
                    return
                  }
                  const reader = new FileReader()
                  reader.onload = () => {
                    set("image", String(reader.result))
                    setError("")
                  }
                  reader.readAsDataURL(f)
                }}
              />
            </Field>
            <Field
              label="Hoặc đường dẫn ảnh"
              hint="Dùng đường dẫn ảnh http/https."
            >
              <input
                type="url"
                value={form.image.startsWith("data:") ? "" : form.image}
                onChange={(e) => set("image", e.target.value)}
                placeholder="https://…"
              />
            </Field>
            {form.image && (
              <button
                type="button"
                className="text-link"
                onClick={() => set("image", "")}
              >
                Xóa ảnh đã chọn
              </button>
            )}
            <label className="wr-checkbox">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => set("active", e.target.checked)}
              />{" "}
              Đang hoạt động
            </label>
            <p className="wr-small">
              Địa điểm ngừng hoạt động không xuất hiện trong lựa chọn của chuyến
              đi mới.
            </p>
          </Panel>
        </div>
        {error && <ErrorBanner>{error}</ErrorBanner>}
        <div className="wa-editor-actions">
          <Action
            variant="secondary"
            disabled={busy}
            onClick={() =>
              dirty
                ? setCancel(true)
                : navigate(id ? `/admin/locations/${id}` : "/admin/locations")
            }
          >
            Hủy
          </Action>
          <Action type="submit" loading={busy}>
            Lưu địa điểm
          </Action>
        </div>
      </form>
      {cancel && (
        <Confirm
          title="Hủy thay đổi chưa lưu?"
          message="Nội dung đang nhập sẽ không được lưu."
          label="Bỏ thay đổi"
          onClose={() => setCancel(false)}
          onConfirm={() => {
            setDirty(false)
            navigate(id ? `/admin/locations/${id}` : "/admin/locations")
          }}
        />
      )}
    </>
  )
}

export function CategoryEditor({
  id,
  onClose,
}: {
  id?: string
  onClose: () => void
}) {
  const { state, setState, notify } = useStore()
  const old = state.categories.find((c) => c.id === id)
  const [name, setName] = useState(old?.name || ""),
    [description, setDescription] = useState(old?.description || ""),
    [active, setActive] = useState(old?.active ?? true),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false)
  return (
    <Modal
      title={id ? "Chỉnh sửa danh mục" : "Thêm danh mục chuyến đi"}
      onClose={() => {
        if (!busy) onClose()
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim()) {
            setError("Tên danh mục không được để trống.")
            return
          }
          if (
            state.categories.some(
              (c) => c.id !== id && normalize(c.name) === normalize(name),
            )
          ) {
            setError("Tên danh mục đã tồn tại.")
            return
          }
          setBusy(true)
          setTimeout(() => {
            const record = {
              id: id || uid(),
              name: name.trim(),
              description: description.trim(),
              active,
            }
            setState((s) =>
              isAdmin(s)
                ? {
                    ...s,
                    categories: id
                      ? s.categories.map((c) => (c.id === id ? record : c))
                      : [...s.categories, record],
                    trips: old
                      ? s.trips.map((t) =>
                          t.category === old.name
                            ? { ...t, category: record.name }
                            : t,
                        )
                      : s.trips,
                  }
                : s,
            )
            notify("Đã lưu danh mục chuyến đi.")
            onClose()
          }, 200)
        }}
      >
        <Field label="Tên danh mục *">
          <input
            autoFocus
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Trekking"
          />
        </Field>
        <Field label="Mô tả">
          <textarea
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Field>
        <label className="wr-checkbox">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />{" "}
          Đang hoạt động
        </label>
        <p className="wr-small">
          Đổi tên sẽ cập nhật tên danh mục trên các chuyến đang tham chiếu.
          Ngừng hoạt động chỉ ngăn sử dụng cho chuyến mới.
        </p>
        {error && <ErrorBanner>{error}</ErrorBanner>}
        <div className="wr-actions">
          <Action variant="secondary" disabled={busy} onClick={onClose}>
            Hủy
          </Action>
          <Action type="submit" loading={busy}>
            Lưu danh mục
          </Action>
        </div>
      </form>
    </Modal>
  )
}

export function ReportDetail({ id }: { id: string }) {
  const { state, setState, notify } = useStore()
  const [decision, setDecision] = useState<"RESOLVED" | "REJECTED" | null>(
      null,
    ),
    [action, setAction] = useState("none"),
    [note, setNote] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("")
  const r = state.reports.find((r) => r.id === id)
  if (!r)
    return (
      <Empty title="Không tìm thấy báo cáo">
        <Link to="/admin/reports">Về danh sách</Link>
      </Empty>
    )

  const target = reportTarget(state, r.target)
  const status = r.status || "PENDING"
  const trip = state.trips.find((t) => t.id === target.id)
  const post = state.posts.find((p) => p.id === target.id)
  const user = state.accounts.find((a) => a.id === target.id)
  const actionLabels: Record<string, string> = {
    none: "Không áp dụng thêm biện pháp",
    hidePost: "Ẩn bài viết",
    hideTrip: "Ẩn chuyến đi",
    cancelTrip: "Hủy chuyến đi",
    lockUser: "Khóa tài khoản",
  }

  const allowed = (s: typeof state, a: string) =>
    a === "none" ||
    (target.exists &&
      ((a === "hidePost" &&
        target.kind === "POST" &&
        !!s.posts.find(
          (p) => p.id === target.id && (!p.status || p.status === "VISIBLE"),
        )) ||
        (a === "hideTrip" &&
          target.kind === "TRIP" &&
          !!s.trips.find((t) => t.id === target.id && t.state !== "HIDDEN")) ||
        (a === "cancelTrip" &&
          target.kind === "TRIP" &&
          !!s.trips.find(
            (t) =>
              t.id === target.id &&
              !["CANCELLED", "COMPLETED"].includes(
                t.state === "HIDDEN" ? t.previousState || "DRAFT" : t.state,
              ),
          )) ||
        (a === "lockUser" &&
          target.kind === "USER" &&
          !!s.accounts.find(
            (u) =>
              u.id === target.id &&
              u.status === "ACTIVE" &&
              u.id !== s.user &&
              (u.role !== "ADMIN" ||
                s.accounts.filter(
                  (x) => x.role === "ADMIN" && x.status === "ACTIVE",
                ).length > 1),
          ))))

  return (
    <>
      <div className="wa-back">
        <Link to="/admin/reports">← Danh sách báo cáo</Link>
      </div>
      <AdminTitle
        eyebrow={`BÁO CÁO · ${r.id.slice(0, 12)}`}
        title={r.reason}
        description="Xác minh đối tượng và nội dung phản ánh trước khi đưa ra kết luận."
      >
        <StatusBadge status={status} />
      </AdminTitle>
      <div className="wa-detail-grid">
        <div>
          <Panel title="Nội dung phản ánh">
            <dl className="wr-facts">
              <dt>Người gửi</dt>
              <dd>
                {r.reporterId ? person(r.reporterId).name : "Chưa có dữ liệu"}
              </dd>
              <dt>Ngày gửi</dt>
              <dd>{r.date ? dateLabel(r.date) : "Chưa có ngày gửi"}</dd>
              <dt>Đối tượng</dt>
              <dd>
                {target.kind === "POST"
                  ? "Bài viết"
                  : target.kind === "TRIP"
                    ? "Chuyến đi"
                    : "Tài khoản"}
              </dd>
            </dl>
            <p className="wa-report-note">
              {r.note || "Người gửi không cung cấp mô tả thêm."}
            </p>
            <p className="wr-small">
              Báo cáo là phản ánh từ người dùng, chưa phải kết luận vi phạm.
            </p>
          </Panel>
          <Panel title="Đối tượng liên quan">
            <h3>{target.title}</h3>
            {target.exists ? (
              <>
                <p>
                  {target.kind === "POST"
                    ? post?.content.slice(0, 350)
                    : target.kind === "TRIP"
                      ? trip?.description
                      : user?.email}
                </p>
                <Link to={target.route}>Mở nội dung để xác minh →</Link>
              </>
            ) : (
              <p>
                Đối tượng không còn tồn tại. Có thể lưu kết luận nhưng không áp
                dụng hành động lên đối tượng.
              </p>
            )}
          </Panel>
        </div>
        <div>
          <Panel title="Tiến trình xử lý">
            <ol className="wa-report-steps">
              <li className="done">
                <span>1</span>
                <div>
                  <strong>Tiếp nhận báo cáo</strong>
                  <small>Ghi nhận lý do và đối tượng phản ánh.</small>
                </div>
              </li>
              <li className={status !== "PENDING" ? "done" : ""}>
                <span>2</span>
                <div>
                  <strong>Xác minh nội dung</strong>
                  <small>Chuyển sang đang xem xét trước khi kết luận.</small>
                </div>
              </li>
              <li
                className={
                  ["RESOLVED", "REJECTED"].includes(status) ? "done" : ""
                }
              >
                <span>3</span>
                <div>
                  <strong>Lưu kết luận</strong>
                  <small>Ghi rõ lý do và biện pháp áp dụng.</small>
                </div>
              </li>
            </ol>
            {status === "PENDING" ? (
              <Action
                onClick={() => {
                  setState((s) =>
                    isAdmin(s)
                      ? {
                          ...s,
                          reports: s.reports.map((x) =>
                            x.id === id && (!x.status || x.status === "PENDING")
                              ? {
                                  ...x,
                                  status: "REVIEWING",
                                  reviewerId: s.user!,
                                }
                              : x,
                          ),
                        }
                      : s,
                  )
                  notify("Báo cáo đã chuyển sang đang xem xét.")
                }}
              >
                Bắt đầu xem xét
              </Action>
            ) : status === "REVIEWING" ? (
              <div className="wa-stack">
                <Action
                  onClick={() => {
                    setDecision("RESOLVED")
                    setAction("none")
                    setNote("")
                  }}
                >
                  Ghi nhận đã xử lý
                </Action>
                <Action
                  variant="secondary"
                  onClick={() => {
                    setDecision("REJECTED")
                    setAction("none")
                    setNote("")
                  }}
                >
                  Không chấp nhận báo cáo
                </Action>
              </div>
            ) : (
              <div className="wa-decision">
                <StatusBadge status={status} />
                <h3>Kết luận đã được lưu</h3>
                <p>{r.decision || "Chưa có ghi chú kết luận."}</p>
                <small>
                  Biện pháp: {r.action || "Không áp dụng thêm biện pháp"}
                </small>
                <small>
                  Người xử lý:{" "}
                  {r.reviewerId ? person(r.reviewerId).name : "Chưa có dữ liệu"}
                </small>
                <small>
                  {r.resolvedAt
                    ? dateLabel(r.resolvedAt)
                    : "Chưa có ngày kết luận"}
                </small>
              </div>
            )}
          </Panel>
        </div>
      </div>
      {decision && (
        <Modal
          title={
            decision === "RESOLVED"
              ? "Lưu kết luận xử lý"
              : "Không chấp nhận báo cáo"
          }
          onClose={() => {
            if (!busy) setDecision(null)
          }}
        >
          <p>
            {decision === "RESOLVED"
              ? "Chỉ áp dụng biện pháp sau khi đã kiểm tra nội dung. Đã xử lý không có nghĩa đối tượng luôn bị xóa."
              : "Báo cáo sẽ kết thúc với trạng thái không chấp nhận; nội dung liên quan được giữ nguyên."}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (note.trim().length < 5) {
                setError("Kết luận cần ít nhất 5 ký tự.")
                return
              }
              if (!allowed(state, action)) {
                setError(
                  "Hành động không còn phù hợp với đối tượng. Hãy kiểm tra lại.",
                )
                return
              }
              setBusy(true)
              setTimeout(() => {
                setState((s) => {
                  if (
                    !isAdmin(s) ||
                    s.reports.find((x) => x.id === id)?.status !==
                      "REVIEWING" ||
                    !allowed(s, action)
                  )
                    return s
                  let next = s
                  if (decision === "RESOLVED") {
                    if (action === "hidePost")
                      next = {
                        ...next,
                        posts: next.posts.map((p) =>
                          p.id === target.id
                            ? {
                                ...p,
                                status: "HIDDEN",
                                moderationReason: note.trim(),
                              }
                            : p,
                        ),
                      }
                    if (action === "hideTrip" || action === "cancelTrip")
                      next = tripChange(
                        next,
                        target.id,
                        action === "hideTrip" ? "hide" : "cancel",
                        note.trim(),
                      )
                    if (action === "lockUser")
                      next = {
                        ...next,
                        accounts: next.accounts.map((a) =>
                          a.id === target.id
                            ? { ...a, status: "LOCKED", reason: note.trim() }
                            : a,
                        ),
                      }
                  }
                  return {
                    ...next,
                    reports: next.reports.map((x) =>
                      x.id === id
                        ? {
                            ...x,
                            status: decision,
                            decision: note.trim(),
                            action: actionLabels[action],
                            reviewerId: s.user!,
                            resolvedAt: dayNow(),
                          }
                        : x,
                    ),
                  }
                })
                setBusy(false)
                setDecision(null)
                notify("Đã lưu kết luận báo cáo.")
              }, 200)
            }}
          >
            {decision === "RESOLVED" && (
              <Field label="Biện pháp áp dụng">
                <select
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                >
                  <option value="none">Không áp dụng thêm biện pháp</option>
                  {target.kind === "POST" && (
                    <option
                      value="hidePost"
                      disabled={!allowed(state, "hidePost")}
                    >
                      Ẩn bài viết
                    </option>
                  )}
                  {target.kind === "TRIP" && (
                    <>
                      <option
                        value="hideTrip"
                        disabled={!allowed(state, "hideTrip")}
                      >
                        Ẩn chuyến đi
                      </option>
                      <option
                        value="cancelTrip"
                        disabled={!allowed(state, "cancelTrip")}
                      >
                        Hủy chuyến đi
                      </option>
                    </>
                  )}
                  {target.kind === "USER" && (
                    <option
                      value="lockUser"
                      disabled={!allowed(state, "lockUser")}
                    >
                      Khóa tài khoản
                    </option>
                  )}
                </select>
              </Field>
            )}
            {decision === "RESOLVED" && action !== "none" && (
              <p className="wr-tip">
                {action === "hideTrip" || action === "cancelTrip"
                  ? "Chuyến sẽ ngừng nhận đăng ký. Các yêu cầu chờ bị hủy; thành viên và người đang chờ nhận thông báo."
                  : action === "hidePost"
                    ? "Bài viết sẽ bị gỡ khỏi danh sách cộng đồng và trang chủ, nhưng nội dung được giữ lại."
                    : "Tài khoản sẽ không thể thực hiện chức năng thành viên. Dữ liệu liên quan được giữ lại."}
              </p>
            )}
            <Field
              label="Kết luận / Lý do *"
              hint="Ít nhất 5 ký tự. Nội dung được lưu cùng quyết định."
            >
              <textarea
                required
                minLength={5}
                maxLength={2000}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </Field>
            {error && <ErrorBanner>{error}</ErrorBanner>}
            <div className="wr-actions">
              <Action
                variant="secondary"
                disabled={busy}
                onClick={() => setDecision(null)}
              >
                Hủy
              </Action>
              <Action type="submit" loading={busy}>
                Lưu kết luận
              </Action>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
