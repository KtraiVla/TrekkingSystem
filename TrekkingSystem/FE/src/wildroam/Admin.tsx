import { useState } from "react"

import { Icon } from "./App"

import { useStore } from "./context"

import {
  isAdmin,
  person,
  tripLabel,
  reportLabel,
  postVisible,
  dateLabel,
  money,
  type ReportStatus,
  type Trip,
} from "./model"

import { Action, Avatar, Badge, Empty, Field, Link, Panel } from "./ui"

import {
  AdminShell,
  AdminTitle,
  AdminFilters,
  AdminTable,
  StatusBadge,
  ModerationDialog,
  AdminPreview,
  ImageCell,
} from "./AdminCommon"

import { normalize, tripChange, reportTarget } from "./admin-model"

import {
  LocationEditor,
  CategoryEditor,
  ReportDetail,
  LocationDetailAdmin,
} from "./AdminEditors"

export default function Admin({
  section = "",
  id,
  edit = false,
}: {
  section?: string
  id?: string
  edit?: boolean
}) {
  return (
    <AdminShell section={section}>
      <AdminContent section={section} id={id} edit={edit} />
    </AdminShell>
  )
}

function AdminContent({
  section,
  id,
  edit,
}: {
  section: string
  id?: string
  edit: boolean
}) {
  switch (section) {
    case "users":
      return id ? <UserDetail id={id} /> : <Users />
    case "posts":
      return id ? <PostAdminDetail id={id} /> : <Posts />
    case "locations":
      return id === "new" || edit ? (
        <LocationEditor id={id === "new" ? undefined : id} />
      ) : id ? (
        <LocationDetailAdmin id={id} />
      ) : (
        <Locations />
      )
    case "trips":
      return id ? <TripAdminDetail id={id} /> : <Trips />
    case "categories":
      return <Categories />
    case "reports":
      return id ? <ReportDetail id={id} /> : <Reports />
    case "statistics":
      return <Statistics />
    default:
      return section ? (
        <Empty title="Trang quản trị không tồn tại">
          <Link to="/admin">Về tổng quan</Link>
        </Empty>
      ) : (
        <Overview />
      )
  }
}

function useFilters() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState(
    new URLSearchParams(location.hash.split("?")[1]).get("status") || "",
  )
  const [page, setPage] = useState(1)
  return {
    search,
    status,
    page,
    onSearch: (v: string) => {
      setSearch(v)
      setPage(1)
    },
    onStatus: (v: string) => {
      setStatus(v)
      setPage(1)
    },
    setPage,
    reset: () => {
      setSearch("")
      setStatus("")
      setPage(1)
    },
  }
}

const slice = <T,>(rows: T[], page: number) =>
  rows.slice((page - 1) * 6, page * 6)

const matches = (text: string, q: string) =>
  normalize(text).includes(normalize(q))

function Back({ section, label }: { section: string; label: string }) {
  return (
    <div className="wa-back">
      <Link to={`/admin/${section}`}>← {label}</Link>
    </div>
  )
}

function Counts({
  items,
}: {
  items: {
    label: string
    value: number
    note: string
    to: string
    icon: "people" | "plan" | "location" | "trail" | "bell" | "mountain"
  }[]
}) {
  return (
    <div className="wa-metrics">
      {items.map((i) => (
        <a key={i.label} href={`#${i.to}`}>
          <span className="wa-metric-label">
            <Icon name={i.icon} />
            {i.label}
          </span>
          <strong>{i.value}</strong>
          <small>
            {i.note}
            <Icon name="arrow" size={14} />
          </small>
        </a>
      ))}
    </div>
  )
}

function Distribution({ rows }: { rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]))
  return (
    <div className="wa-distribution">
      {rows.map(([label, count]) => (
        <div key={label}>
          <div>
            <span>{label}</span>
            <strong>{count}</strong>
          </div>
          <div className="wr-progress">
            <i style={{ width: `${(count / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function Overview() {
  const { state } = useStore()
  const pending = state.reports.filter(
    (r) => !r.status || ["PENDING", "REVIEWING"].includes(r.status),
  )
  return (
    <>
      <AdminTitle
        eyebrow="MỘT CỘNG ĐỒNG ĐƯỢC CHĂM SÓC"
        title="Tổng quan hệ thống"
        description="Theo dõi nội dung, thành viên và các báo cáo cần được xem xét."
      />
      <Counts
        items={[
          {
            label: "Người dùng",
            value: state.accounts.length,
            note: `${state.accounts.filter((a) => a.status === "ACTIVE").length} tài khoản hoạt động`,
            to: "/admin/users",
            icon: "people",
          },

          {
            label: "Chuyến đi",
            value: state.trips.length,
            note: `${state.trips.filter((t) => t.state === "OPEN").length} chuyến mở đăng ký`,
            to: "/admin/trips",
            icon: "trail",
          },

          {
            label: "Bài viết",
            value: state.posts.filter((p) => p.status !== "DELETED").length,
            note: `${state.posts.filter(postVisible).length} bài đang hiển thị`,
            to: "/admin/posts",
            icon: "plan",
          },

          {
            label: "Địa điểm",
            value: state.locations.filter((l) => l.active).length,
            note: "Địa điểm đang hoạt động",
            to: "/admin/locations",
            icon: "location",
          },
        ]}
      />
      <div className="wa-overview-grid">
        <Panel
          title="Báo cáo cần xem xét"
          action={<Link to="/admin/reports">Xem tất cả →</Link>}
        >
          {pending.length ? pending.slice(0, 4).map((r) => {
              const target = reportTarget(state, r.target)
              return (
                <a
                  className="wa-report-preview"
                  href={`#/admin/reports/${r.id}`}
                  key={r.id}
                >
                  <span className="wa-report-icon">
                    <Icon name="bell" />
                  </span>
                  <div>
                    <StatusBadge status={r.status || "PENDING"} />
                    <h3>{r.reason}</h3>
                    <p>{target.title}</p>
                    <small>
                      {r.date ? dateLabel(r.date) : "Chưa có ngày gửi"}
                    </small>
                  </div>
                  <Icon name="arrow" size={17} />
                </a>
              )
            }) : <Empty
              title="Không có báo cáo cần xử lý"
              description="Các báo cáo mới từ cộng đồng sẽ xuất hiện tại đây."
            />}
        </Panel>
        <Panel
          title="Trạng thái chuyến đi"
          action={<Link to="/admin/statistics">Chi tiết →</Link>}
        >
          <Distribution
            rows={(Object.entries(tripLabel) as [Trip["state"], string][]).map(
              ([key, label]) => [
                label,
                state.trips.filter((t) => t.state === key).length,
              ],
            )}
          />
        </Panel>
      </div>
      <div className="wa-overview-grid">
        <Panel title="Quản lý nội dung">
          <div className="wa-shortcuts">
            {[
              [
                "Địa điểm",
                "Duy trì những điểm đến đang hoạt động.",
                "/admin/locations",
              ],
              [
                "Danh mục",
                "Giữ phân loại chuyến đi rõ ràng.",
                "/admin/categories",
              ],
              [
                "Bài viết",
                "Xem xét nội dung được cộng đồng chia sẻ.",
                "/admin/posts",
              ],
            ].map(([title, text, to]) => (
              <a href={`#${to}`} key={to}>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <Icon name="arrow" />
              </a>
            ))}
          </div>
        </Panel>
        <Panel title="Tình trạng tài khoản">
          <Distribution
            rows={[
              [
                "Đang hoạt động",
                state.accounts.filter((a) => a.status === "ACTIVE").length,
              ],
              [
                "Đã khóa",
                state.accounts.filter((a) => a.status === "LOCKED").length,
              ],
            ]}
          />
          <p className="wr-small wa-margin">
            Vai trò Admin thuộc tài khoản. Người tổ chức và thành viên tham gia
            là vai trò riêng trong từng chuyến đi.
          </p>
        </Panel>
      </div>
    </>
  )
}

function Users() {
  const { state } = useStore()
  const f = useFilters()
  const [role, setRole] = useState("")
  const rows = state.accounts.filter(
    (a) =>
      matches(
        `${person(a.id).name} ${state.profiles[a.id]?.name || ""} ${a.email}`,
        f.search,
      ) &&
      (!f.status || a.status === f.status) &&
      (!role || a.role === role),
  )
  return (
    <>
      <AdminTitle
        title="Quản lý người dùng"
        description="Tra cứu tài khoản, xem hoạt động và kiểm soát trạng thái truy cập."
      />
      <AdminFilters
        search={f.search}
        onSearch={f.onSearch}
        placeholder="Tìm theo họ tên hoặc email"
        onReset={() => {
          f.reset()
          setRole("")
        }}
      >
        <Field label="Trạng thái">
          <select value={f.status} onChange={(e) => f.onStatus(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="ACTIVE">Đang hoạt động</option>
            <option value="LOCKED">Đã khóa</option>
          </select>
        </Field>
        <Field label="Vai trò tài khoản">
          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value)
              f.setPage(1)
            }}
          >
            <option value="">Tất cả vai trò</option>
            <option value="MEMBER">Thành viên</option>
            <option value="ADMIN">Admin</option>
          </select>
        </Field>
      </AdminFilters>
      <AdminPreview title="Người dùng">
        <AdminTable
          caption="Danh sách tài khoản"
          columns={[
            "Người dùng",
            "Vai trò",
            "Trạng thái",
            "Ngày tạo",
            "Thao tác",
          ]}
          count={rows.length}
          page={f.page}
          onPage={f.setPage}
        >
          {slice(rows, f.page).map((a) => (
            <tr key={a.id}>
              <td>
                <div className="wr-person">
                  <Avatar id={a.id} />
                  <div>
                    <strong>
                      {state.profiles[a.id]?.name || person(a.id).name}
                    </strong>
                    <small>{a.email}</small>
                  </div>
                </div>
              </td>
              <td>{a.role === "ADMIN" ? "Admin" : "Thành viên"}</td>
              <td>
                <StatusBadge status={a.status} />
              </td>
              <td>
                {a.createdAt ? dateLabel(a.createdAt) : "Chưa có dữ liệu"}
              </td>
              <td>
                <Link to={`/admin/users/${a.id}`}>Xem chi tiết →</Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminPreview>
    </>
  )
}

function UserDetail({ id }: { id: string }) {
  const { state, setState, notify } = useStore()
  const [confirm, setConfirm] = useState(false)
  const account = state.accounts.find((a) => a.id === id)
  if (!account)
    return (
      <Empty title="Không tìm thấy tài khoản">
        <Link to="/admin/users">Về danh sách</Link>
      </Empty>
    )
  const owned = state.trips.filter((t) => t.hostId === id),
    joined = state.trips.filter((t) => t.memberIds.includes(id))
  const canLock =
    id !== state.user &&
    (account.role !== "ADMIN" ||
      state.accounts.filter((a) => a.role === "ADMIN" && a.status === "ACTIVE")
        .length > 1)
  return (
    <>
      <Back section="users" label="Danh sách người dùng" />
      <AdminTitle
        eyebrow="HỒ SƠ TÀI KHOẢN"
        title={state.profiles[id]?.name || person(id).name}
        description={account.email}
      >
        <StatusBadge status={account.status} />
      </AdminTitle>
      <div className="wa-detail-grid">
        <Panel title="Thông tin tài khoản">
          <div className="wa-user-profile">
            <Avatar id={id} />
            <div>
              <h2>{state.profiles[id]?.name || person(id).name}</h2>
              <Badge>
                {account.role === "ADMIN" ? "Admin hệ thống" : "Thành viên"}
              </Badge>
            </div>
          </div>
          <dl className="wr-facts">
            <dt>Email</dt>
            <dd>{account.email}</dd>
            <dt>Ngày tạo</dt>
            <dd>
              {account.createdAt
                ? dateLabel(account.createdAt)
                : "Chưa có dữ liệu"}
            </dd>
            <dt>Chuyến tổ chức</dt>
            <dd>{owned.length}</dd>
            <dt>Chuyến là thành viên</dt>
            <dd>{joined.length}</dd>
            <dt>Bài viết</dt>
            <dd>
              {
                state.posts.filter(
                  (p) => p.author === id && p.status !== "DELETED",
                ).length
              }
            </dd>
          </dl>
          {state.profiles[id]?.bio && <p>{state.profiles[id].bio}</p>}
          <Link to={`/profile/${id}`}>Xem hồ sơ công khai →</Link>
        </Panel>
        <Panel title="Trạng thái truy cập">
          <p>
            {account.status === "LOCKED"
              ? "Tài khoản đang bị khóa và không thể thực hiện chức năng thành viên."
              : "Tài khoản có thể sử dụng chức năng theo vai trò được cấp."}
          </p>
          {account.reason && (
            <div className="wr-tip">Lý do gần nhất: {account.reason}</div>
          )}
          {account.status === "LOCKED" ? (
            <Action onClick={() => setConfirm(true)}>Mở khóa tài khoản</Action>
          ) : canLock ? (
            <Action variant="danger" onClick={() => setConfirm(true)}>
              Khóa tài khoản
            </Action>
          ) : (
            <p className="wr-small">
              Không khóa tài khoản đang đăng nhập hoặc Admin hoạt động cuối
              cùng.
            </p>
          )}
          <p className="wr-small wa-margin">
            Lịch sử chuyến đi và các khoản chi liên quan được giữ lại khi tài
            khoản bị khóa.
          </p>
        </Panel>
      </div>
      <Panel title="Các chuyến đi liên quan">
        {joined.length ? (
          joined.map((t) => (
            <a
              className="wa-related-row"
              href={`#/admin/trips/${t.id}`}
              key={t.id}
            >
              <strong>{t.title}</strong>
              <Badge>
                {t.hostId === id ? "Người tổ chức" : "Thành viên tham gia"}
              </Badge>
              <Icon name="arrow" size={17} />
            </a>
          ))
        ) : (
          <Empty
            title="Chưa có chuyến đi liên quan"
            description="Tài khoản chưa tổ chức hoặc tham gia chuyến đi."
          />
        )}
      </Panel>
      {confirm && (
        <ModerationDialog
          title={
            account.status === "LOCKED"
              ? "Mở khóa tài khoản?"
              : "Khóa tài khoản?"
          }
          message={
            account.status === "LOCKED"
              ? "Tài khoản sẽ được sử dụng lại chức năng thành viên."
              : "Tài khoản sẽ ngừng thực hiện các chức năng thành viên. Dữ liệu liên quan được giữ nguyên."
          }
          label={
            account.status === "LOCKED" ? "Mở khóa tài khoản" : "Khóa tài khoản"
          }
          danger={account.status !== "LOCKED"}
          onClose={() => setConfirm(false)}
          onConfirm={(reason) => {
            setState((s) =>
              isAdmin(s)
                ? {
                    ...s,
                    accounts: s.accounts.map((a) =>
                      a.id === id
                        ? {
                            ...a,
                            status: a.status === "LOCKED" ? "ACTIVE" : "LOCKED",
                            reason,
                          }
                        : a,
                    ),
                  }
                : s,
            )
            notify("Đã cập nhật trạng thái tài khoản.")
          }}
        />
      )}
    </>
  )
}

function Posts() {
  const { state } = useStore()
  const f = useFilters()
  const rows = state.posts.filter(
    (p) =>
      matches(`${p.title} ${person(p.author).name}`, f.search) &&
      (!f.status || (p.status || "VISIBLE") === f.status),
  )
  return (
    <>
      <AdminTitle
        title="Quản lý bài viết"
        description="Xem xét nội dung cộng đồng, ẩn vi phạm và khôi phục bài viết phù hợp."
      />
      <AdminFilters
        search={f.search}
        onSearch={f.onSearch}
        placeholder="Tìm tiêu đề hoặc tác giả"
        onReset={f.reset}
      >
        <Field label="Trạng thái">
          <select value={f.status} onChange={(e) => f.onStatus(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="VISIBLE">Đang hiển thị</option>
            <option value="HIDDEN">Đã ẩn</option>
            <option value="DELETED">Đã xóa mềm</option>
          </select>
        </Field>
      </AdminFilters>
      <AdminPreview title="Bài viết">
        <AdminTable
          caption="Nội dung cộng đồng"
          columns={[
            "Bài viết",
            "Tác giả",
            "Ngày đăng",
            "Trạng thái",
            "Thao tác",
          ]}
          count={rows.length}
          page={f.page}
          onPage={f.setPage}
        >
          {slice(rows, f.page).map((p) => (
            <tr key={p.id}>
              <td>
                <ImageCell
                  image={p.image}
                  title={p.title}
                  sub={`Mã bài · ${p.id.slice(0, 8)}`}
                  to={`/admin/posts/${p.id}`}
                />
              </td>
              <td>{person(p.author).name}</td>
              <td>{dateLabel(p.date)}</td>
              <td>
                <StatusBadge status={p.status || "VISIBLE"} />
              </td>
              <td>
                <Link to={`/admin/posts/${p.id}`}>Xem xét →</Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminPreview>
    </>
  )
}

function PostAdminDetail({ id }: { id: string }) {
  const { state, setState, notify } = useStore()
  const [confirm, setConfirm] = useState(false)
  const p = state.posts.find((p) => p.id === id)
  if (!p)
    return (
      <Empty title="Bài viết không tồn tại">
        <Link to="/admin/posts">Về danh sách</Link>
      </Empty>
    )
  const hidden = p.status === "HIDDEN"
  return (
    <>
      <Back section="posts" label="Danh sách bài viết" />
      <AdminTitle
        eyebrow="XEM XÉT NỘI DUNG"
        title={p.title}
        description={`${person(p.author).name} · ${dateLabel(p.date)}`}
      >
        <StatusBadge status={p.status || "VISIBLE"} />
      </AdminTitle>
      <div className="wa-detail-grid">
        <Panel>
          <img
            className="wa-content-cover"
            src={p.image}
            alt="Ảnh bìa bài viết"
          />
          <article className="wa-reading">
            {p.content.split("\n\n").map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </article>
        </Panel>
        <div>
          <Panel title="Kiểm duyệt bài viết">
            <p>
              Đọc nội dung và đối chiếu báo cáo liên quan trước khi quyết định.
            </p>
            {p.moderationReason && (
              <div className="wr-tip">{p.moderationReason}</div>
            )}
            {p.status === "DELETED" ? (
              <p className="wr-small">
                Bài đã xóa mềm. Lưu lại để tham chiếu; không tự khôi phục theo
                chính sách hiện tại.
              </p>
            ) : (
              <Action
                variant={hidden ? "primary" : "danger"}
                onClick={() => setConfirm(true)}
              >
                {hidden ? "Khôi phục bài viết" : "Ẩn bài viết"}
              </Action>
            )}
            {postVisible(p) && (
              <div className="wa-margin">
                <Link to={`/posts/${id}`}>Mở trang công khai →</Link>
              </div>
            )}
          </Panel>
          <Panel title="Báo cáo liên quan">
            {state.reports
              .filter((r) => r.target === `POST:${id}`)
              .map((r) => (
                <a
                  className="wa-related-row"
                  key={r.id}
                  href={`#/admin/reports/${r.id}`}
                >
                  <strong>{r.reason}</strong>
                  <StatusBadge status={r.status || "PENDING"} />
                </a>
              ))}
            {!state.reports.some((r) => r.target === `POST:${id}`) && (
              <p>Chưa có báo cáo cho bài viết này.</p>
            )}
          </Panel>
        </div>
      </div>
      {confirm && (
        <ModerationDialog
          title={hidden ? "Khôi phục bài viết?" : "Ẩn bài viết?"}
          message={
            hidden
              ? "Bài viết sẽ xuất hiện lại trên trang cộng đồng."
              : "Bài viết sẽ bị gỡ khỏi danh sách công khai. Nội dung được giữ lại để xem xét."
          }
          label={hidden ? "Khôi phục bài viết" : "Ẩn bài viết"}
          danger={!hidden}
          onClose={() => setConfirm(false)}
          onConfirm={(reason) => {
            setState((s) =>
              isAdmin(s)
                ? {
                    ...s,
                    posts: s.posts.map((x) =>
                      x.id === id
                        ? {
                            ...x,
                            status: hidden ? "VISIBLE" : "HIDDEN",
                            moderationReason: reason,
                          }
                        : x,
                    ),
                  }
                : s,
            )
            notify("Đã cập nhật trạng thái bài viết.")
          }}
        />
      )}
    </>
  )
}

function Locations() {
  const { state } = useStore()
  const f = useFilters()
  const rows = state.locations.filter(
    (l) =>
      matches(`${l.name} ${l.province}`, f.search) &&
      (!f.status || (l.active ? "ACTIVE" : "HIDDEN") === f.status),
  )
  return (
    <>
      <AdminTitle
        title="Quản lý địa điểm"
        description="Duy trì nội dung điểm đến, hình ảnh và trạng thái sử dụng trong chuyến đi."
      >
        <Link to="/admin/locations/new" button>
          + Thêm địa điểm
        </Link>
      </AdminTitle>
      <AdminFilters
        search={f.search}
        onSearch={f.onSearch}
        placeholder="Tìm địa điểm hoặc tỉnh thành"
        onReset={f.reset}
      >
        <Field label="Trạng thái">
          <select value={f.status} onChange={(e) => f.onStatus(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="ACTIVE">Đang hoạt động</option>
            <option value="HIDDEN">Đã ẩn</option>
          </select>
        </Field>
      </AdminFilters>
      <AdminPreview title="Địa điểm">
        <AdminTable
          caption="Các điểm đến"
          columns={[
            "Địa điểm",
            "Hoạt động / Độ khó",
            "Chuyến liên quan",
            "Trạng thái",
            "Thao tác",
          ]}
          count={rows.length}
          page={f.page}
          onPage={f.setPage}
        >
          {slice(rows, f.page).map((l) => (
            <tr key={l.id}>
              <td>
                <ImageCell
                  image={l.image}
                  title={l.name}
                  sub={l.province}
                  to={`/admin/locations/${l.id}`}
                />
              </td>
              <td>
                {l.activity}
                <small className="wa-cell-sub">{l.level}</small>
              </td>
              <td>
                {state.trips.filter((t) => t.locationId === l.id).length} chuyến
              </td>
              <td>
                <StatusBadge status={l.active ? "ACTIVE" : "HIDDEN"} />
              </td>
              <td>
                <Link to={`/admin/locations/${l.id}`}>Chi tiết →</Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminPreview>
    </>
  )
}

function Trips() {
  const { state } = useStore()
  const f = useFilters()
  const rows = state.trips.filter(
    (t) =>
      matches(`${t.title} ${t.place} ${person(t.hostId).name}`, f.search) &&
      (!f.status || t.state === f.status),
  )
  return (
    <>
      <AdminTitle
        title="Quản trị chuyến đi"
        description="Theo dõi hành trình, kiểm tra thông tin và xử lý các chuyến đi vi phạm."
      />
      <AdminFilters
        search={f.search}
        onSearch={f.onSearch}
        placeholder="Tìm chuyến đi, địa điểm hoặc người tổ chức"
        onReset={f.reset}
      >
        <Field label="Trạng thái">
          <select value={f.status} onChange={(e) => f.onStatus(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            {Object.entries(tripLabel).map(([key, label]) => (
              <option value={key} key={key}>
                {label}
              </option>
            ))}
          </select>
        </Field>
      </AdminFilters>
      <AdminPreview title="Chuyến đi">
        <AdminTable
          caption="Danh sách chuyến đi"
          columns={[
            "Chuyến đi",
            "Người tổ chức",
            "Thời gian",
            "Thành viên",
            "Trạng thái",
            "Thao tác",
          ]}
          count={rows.length}
          page={f.page}
          onPage={f.setPage}
        >
          {slice(rows, f.page).map((t) => (
            <tr key={t.id}>
              <td>
                <ImageCell
                  image={t.image}
                  title={t.title}
                  sub={t.place}
                  to={`/admin/trips/${t.id}`}
                />
              </td>
              <td>{person(t.hostId).name}</td>
              <td>
                {dateLabel(t.start)}
                <small className="wa-cell-sub">đến {dateLabel(t.end)}</small>
              </td>
              <td>
                {t.memberIds.length}/{t.capacity}
              </td>
              <td>
                <Badge
                  tone={
                    ["HIDDEN", "CANCELLED"].includes(t.state) ? "muted" : ""
                  }
                >
                  {tripLabel[t.state]}
                </Badge>
              </td>
              <td>
                <Link to={`/admin/trips/${t.id}`}>Kiểm tra →</Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminPreview>
    </>
  )
}

function TripAdminDetail({ id }: { id: string }) {
  const { state, setState, notify } = useStore()
  const [action, setAction] = useState<"hide" | "restore" | "cancel" | null>(
    null,
  )
  const t = state.trips.find((t) => t.id === id)
  if (!t)
    return (
      <Empty title="Không tìm thấy chuyến đi">
        <Link to="/admin/trips">Về danh sách</Link>
      </Empty>
    )
  const label =
    action === "hide"
      ? "Ẩn chuyến đi"
      : action === "restore"
        ? "Khôi phục chuyến đi"
        : "Hủy chuyến đi"
  const base = t.state === "HIDDEN" ? t.previousState : t.state
  return (
    <>
      <Back section="trips" label="Danh sách chuyến đi" />
      <AdminTitle
        eyebrow="THÔNG TIN HÀNH TRÌNH"
        title={t.title}
        description={`${t.place} · ${dateLabel(t.start)} – ${dateLabel(t.end)}`}
      >
        <Badge>{tripLabel[t.state]}</Badge>
      </AdminTitle>
      <div className="wa-detail-grid">
        <Panel>
          <img className="wa-content-cover" src={t.image} alt={t.title} />
          <h2>Thông tin chuyến đi</h2>
          <p>{t.description}</p>
          <dl className="wr-facts">
            <dt>Người tổ chức chính</dt>
            <dd>
              <Link to={`/admin/users/${t.hostId}`}>
                {person(t.hostId).name}
              </Link>
            </dd>
            <dt>Danh mục</dt>
            <dd>{t.category}</dd>
            {t.budget>0&&<><dt>Ngân sách dự kiến cả nhóm</dt><dd>{money(t.budget)}</dd></>}
            <dt>Thành viên</dt>
            <dd>
              {t.memberIds.length}/{t.capacity}
            </dd>
            <dt>Trạng thái</dt>
            <dd>{tripLabel[t.state]}</dd>
          </dl>
          <h3>Lưu ý của người tổ chức</h3>
          <p>{t.notes}</p>
        </Panel>
        <div>
          <Panel title="Quyết định quản trị">
            <p>
              Ẩn chuyến sẽ ngừng nhận yêu cầu và hủy các yêu cầu chờ. Khôi phục
              không tự khôi phục các yêu cầu đã hủy.
            </p>
            {t.moderationReason && (
              <div className="wr-tip">{t.moderationReason}</div>
            )}
            <div className="wa-stack">
              {t.state === "HIDDEN" ? (
                <Action onClick={() => setAction("restore")}>
                  Khôi phục chuyến đi
                </Action>
              ) : (
                <Action variant="secondary" onClick={() => setAction("hide")}>
                  Ẩn chuyến đi
                </Action>
              )}
              {!["CANCELLED", "COMPLETED"].includes(base || "") && (
                <Action variant="danger" onClick={() => setAction("cancel")}>
                  Hủy chuyến đi
                </Action>
              )}
            </div>
            {t.state === "HIDDEN" && !t.previousState && (
              <p className="wr-small wa-margin">
                Chưa có trạng thái trước khi ẩn. Khôi phục sẽ đưa chuyến về bản
                nháp để kiểm tra.
              </p>
            )}
            {!["HIDDEN", "DRAFT"].includes(t.state) && (
              <div className="wa-margin">
                <Link to={`/trips/${id}`}>Mở trang chuyến đi →</Link>
              </div>
            )}
          </Panel>
          <Panel title="Báo cáo liên quan">
            {state.reports
              .filter((r) => r.target === `TRIP:${id}`)
              .map((r) => (
                <a
                  className="wa-related-row"
                  key={r.id}
                  href={`#/admin/reports/${r.id}`}
                >
                  <strong>{r.reason}</strong>
                  <StatusBadge status={r.status || "PENDING"} />
                </a>
              ))}
            {!state.reports.some((r) => r.target === `TRIP:${id}`) && (
              <p>Chưa có báo cáo cho chuyến đi này.</p>
            )}
          </Panel>
        </div>
      </div>
      <Panel title="Thành viên hiện tại">
        <div className="wa-member-grid">
          {t.memberIds.map((id) => (
            <div className="wr-person" key={id}>
              <Avatar id={id} />
              <div>
                <Link to={`/admin/users/${id}`}>{person(id).name}</Link>
                <small>
                  {id === t.hostId ? "Người tổ chức" : "Thành viên tham gia"}
                </small>
              </div>
            </div>
          ))}
        </div>
      </Panel>
      {action && (
        <ModerationDialog
          title={`${label}?`}
          message={
            action === "restore"
              ? "Chuyến đi sẽ trở về trạng thái trước khi ẩn; các thành viên được thông báo."
              : "Chuyến ngừng nhận yêu cầu. Yêu cầu chờ được hủy; thành viên và người đang chờ nhận thông báo."
          }
          label={label}
          danger={action !== "restore"}
          onClose={() => setAction(null)}
          onConfirm={(reason) => {
            setState((s) =>
              isAdmin(s) ? tripChange(s, id, action, reason) : s,
            )
            notify("Đã cập nhật trạng thái chuyến đi.")
          }}
        />
      )}
    </>
  )
}

function Categories() {
  const { state, setState, notify } = useStore()
  const f = useFilters()
  const [editor, setEditor] = useState<string | null>(null),
    [remove, setRemove] = useState<string | null>(null)
  const rows = state.categories.filter(
    (c) =>
      matches(c.name, f.search) &&
      (!f.status || (c.active ? "ACTIVE" : "HIDDEN") === f.status),
  )
  return (
    <>
      <AdminTitle
        title="Danh mục chuyến đi"
        description="Quản lý các loại hoạt động được sử dụng khi tạo chuyến đi."
      >
        <Action onClick={() => setEditor("new")}>+ Thêm danh mục</Action>
      </AdminTitle>
      <AdminFilters
        search={f.search}
        onSearch={f.onSearch}
        placeholder="Tìm tên danh mục"
        onReset={f.reset}
      >
        <Field label="Trạng thái">
          <select value={f.status} onChange={(e) => f.onStatus(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="ACTIVE">Đang hoạt động</option>
            <option value="HIDDEN">Ngừng hoạt động</option>
          </select>
        </Field>
      </AdminFilters>
      <AdminPreview title="Danh mục">
        <AdminTable
          caption="Phân loại hoạt động"
          columns={[
            "Danh mục",
            "Mô tả",
            "Số chuyến sử dụng",
            "Trạng thái",
            "Thao tác",
          ]}
          count={rows.length}
          page={f.page}
          onPage={f.setPage}
        >
          {slice(rows, f.page).map((c) => {
            const refs = state.trips.filter((t) => t.category === c.name).length
            return (
              <tr key={c.id}>
                <td>
                  <strong>{c.name}</strong>
                </td>
                <td>{c.description || "Chưa có mô tả"}</td>
                <td>{refs} chuyến</td>
                <td>
                  <Badge tone={c.active ? "" : "muted"}>{c.active ? "Đang hoạt động" : "Ngừng hoạt động"}</Badge>
                </td>
                <td>
                  <div className="wr-row-actions">
                    <button onClick={() => setEditor(c.id)}>Chỉnh sửa</button>
                    {refs === 0 ? (
                      <button onClick={() => setRemove(c.id)}>
                        Xóa danh mục
                      </button>
                    ) : (
                      <small>Đang được sử dụng</small>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </AdminTable>
      </AdminPreview>
      {editor && (
        <CategoryEditor
          id={editor === "new" ? undefined : editor}
          onClose={() => setEditor(null)}
        />
      )}
      {remove && (
        <ModerationDialog
          title="Xóa danh mục chưa sử dụng?"
          message="Danh mục sẽ bị gỡ khỏi danh sách. Danh mục có chuyến đi tham chiếu không thể xóa."
          label="Xóa danh mục"
          onClose={() => setRemove(null)}
          onConfirm={() => {
            setState((s) => {
              const c = s.categories.find((c) => c.id === remove)
              return isAdmin(s) &&
                c &&
                !s.trips.some((t) => t.category === c.name)
                ? {
                    ...s,
                    categories: s.categories.filter((c) => c.id !== remove),
                  }
                : s
            })
            notify("Đã xử lý yêu cầu xóa danh mục.")
          }}
        />
      )}
    </>
  )
}

function Reports() {
  const { state } = useStore()
  const f = useFilters()
  const [type, setType] = useState("")
  const rows = state.reports.filter(
    (r) =>
      matches(
        `${r.reason} ${r.note} ${reportTarget(state, r.target).title}`,
        f.search,
      ) &&
      (!f.status || (r.status || "PENDING") === f.status) &&
      (!type || r.target.startsWith(type + ":")),
  )
  return (
    <>
      <AdminTitle
        eyebrow="GIỮ CỘNG ĐỒNG LÀNH MẠNH"
        title="Báo cáo vi phạm"
        description="Tiếp nhận phản ánh, xác minh nội dung và ghi lại kết quả xử lý."
      />
      <div className="wa-report-summary">
        {([
          "PENDING",
          "REVIEWING",
          "RESOLVED",
          "REJECTED",
        ] as ReportStatus[]).map((key) => (
          <button
            key={key}
            className={f.status === key ? "active" : ""}
            onClick={() => f.onStatus(f.status === key ? "" : key)}
          >
            <span>{reportLabel[key]}</span>
            <strong>
              {
                state.reports.filter((r) => (r.status || "PENDING") === key)
                  .length
              }
            </strong>
          </button>
        ))}
      </div>
      <AdminFilters
        search={f.search}
        onSearch={f.onSearch}
        placeholder="Tìm lý do, nội dung hoặc đối tượng"
        onReset={() => {
          f.reset()
          setType("")
        }}
      >
        <Field label="Trạng thái">
          <select value={f.status} onChange={(e) => f.onStatus(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            {Object.entries(reportLabel).map(([key, label]) => (
              <option value={key} key={key}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Đối tượng">
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value)
              f.setPage(1)
            }}
          >
            <option value="">Tất cả đối tượng</option>
            <option value="POST">Bài viết</option>
            <option value="TRIP">Chuyến đi</option>
            <option value="USER">Tài khoản</option>
          </select>
        </Field>
      </AdminFilters>
      <AdminPreview title="Báo cáo">
        <AdminTable
          caption="Danh sách báo cáo"
          columns={[
            "Báo cáo / Đối tượng",
            "Người gửi",
            "Ngày gửi",
            "Trạng thái",
            "Thao tác",
          ]}
          count={rows.length}
          page={f.page}
          onPage={f.setPage}
        >
          {slice(rows, f.page).map((r) => (
            <tr key={r.id}>
              <td>
                <strong>{r.reason}</strong>
                <small className="wa-cell-sub">
                  {reportTarget(state, r.target).title}
                </small>
              </td>
              <td>
                {r.reporterId ? person(r.reporterId).name : "Chưa có dữ liệu"}
              </td>
              <td>{r.date ? dateLabel(r.date) : "Chưa có ngày gửi"}</td>
              <td>
                <StatusBadge status={r.status || "PENDING"} />
              </td>
              <td>
                <Link to={`/admin/reports/${r.id}`}>Xem xét →</Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminPreview>
    </>
  )
}

function Statistics() {
  const { state } = useStore()
  const [from, setFrom] = useState(""),
    [to, setTo] = useState("")
  const valid = !from || !to || from <= to
  const inRange = (day?: string) =>
    valid &&
    ((!from && !to) ||
      (!!day &&
        (!from || day.slice(0, 10) >= from) &&
        (!to || day.slice(0, 10) <= to)))
  const users = state.accounts.filter((a) => inRange(a.createdAt)),
    trips = state.trips.filter((t) => inRange(t.createdAt)),
    posts = state.posts.filter((p) => inRange(p.date)),
    reports = state.reports.filter((r) => inRange(r.date))
  const missing =
    state.accounts.filter((a) => !a.createdAt).length +
    state.trips.filter((t) => !t.createdAt).length +
    state.reports.filter((r) => !r.date).length
  return (
    <>
      <AdminTitle
        eyebrow="SỐ LIỆU TỪ DỮ LIỆU HIỆN CÓ"
        title="Thống kê hệ thống"
        description="Tổng hợp tài khoản, chuyến đi, bài viết và báo cáo theo ngày tạo hoặc ngày gửi."
      />
      <section className="wa-filters">
        <Field label="Từ ngày">
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </Field>
        <Field label="Đến ngày">
          <input
            type="date"
            min={from}
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </Field>
        <Action
          variant="secondary"
          onClick={() => {
            setFrom("")
            setTo("")
          }}
        >
          Toàn bộ thời gian
        </Action>
      </section>
      {!valid && (
        <p className="wr-error" role="alert">
          Ngày kết thúc phải bằng hoặc sau ngày bắt đầu.
        </p>
      )}
      <p className="wr-small">
        {from || to
          ? `Phạm vi: ${from ? dateLabel(from) : "Không giới hạn đầu"} – ${
              to ? dateLabel(to) : "Không giới hạn cuối"
            }. Bản ghi thiếu ngày được loại khỏi khoảng lọc.`
          : "Đang tính toàn bộ thời gian, bao gồm bản ghi chưa có ngày tạo."}
        {missing > 0 && ` Có ${missing} bản ghi chưa có ngày.`} Địa điểm hoạt
        động được tính tại thời điểm hiện tại.
      </p>
      <Counts
        items={[
          {
            label: "Tài khoản",
            value: users.length,
            note: "Theo ngày tạo tài khoản",
            to: "/admin/users",
            icon: "people",
          },
          {
            label: "Chuyến đi",
            value: trips.length,
            note: "Theo ngày tạo chuyến",
            to: "/admin/trips",
            icon: "trail",
          },
          {
            label: "Bài viết",
            value: posts.length,
            note: "Theo ngày đăng, gồm trạng thái ẩn/xóa",
            to: "/admin/posts",
            icon: "plan",
          },
          {
            label: "Báo cáo",
            value: reports.length,
            note: "Theo ngày gửi báo cáo",
            to: "/admin/reports",
            icon: "bell",
          },
        ]}
      />
      <div className="wa-overview-grid">
        <Panel title="Chuyến đi theo trạng thái">
          <Distribution
            rows={(Object.entries(tripLabel) as [Trip["state"], string][]).map(
              ([key, label]) => [
                label,
                trips.filter((t) => t.state === key).length,
              ],
            )}
          />
        </Panel>
        <Panel title="Báo cáo theo trạng thái">
          <Distribution
            rows={(Object.entries(reportLabel) as [ReportStatus, string][]).map(
              ([key, label]) => [
                label,
                reports.filter((r) => (r.status || "PENDING") === key).length,
              ],
            )}
          />
        </Panel>
        <Panel title="Tài khoản theo trạng thái">
          <Distribution
            rows={[
              [
                "Đang hoạt động",
                users.filter((a) => a.status === "ACTIVE").length,
              ],
              ["Đã khóa", users.filter((a) => a.status === "LOCKED").length],
            ]}
          />
        </Panel>
        <Panel title="Nội dung và địa điểm">
          <Distribution
            rows={[
              ["Bài đang hiển thị", posts.filter(postVisible).length],
              ["Bài đã ẩn", posts.filter((p) => p.status === "HIDDEN").length],
              [
                "Bài đã xóa mềm",
                posts.filter((p) => p.status === "DELETED").length,
              ],
              [
                "Địa điểm hoạt động hiện tại",
                state.locations.filter((l) => l.active).length,
              ],
            ]}
          />
        </Panel>
      </div>
    </>
  )
}
