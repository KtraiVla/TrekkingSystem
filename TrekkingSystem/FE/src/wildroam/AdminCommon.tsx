import { useState, type ReactNode } from "react"

import { Icon, Logo } from "./App"

import { useStore } from "./context"

import { isAdmin, person } from "./model"

import {
  Action,
  Badge,
  Empty,
  ErrorBanner,
  Field,
  Link,
  Modal,
  Pagination,
  navigate,
} from "./ui"

import { LoadingSurface } from "./PreviewStates"

export const adminNav = [
  ["", "Tổng quan", "compass"],
  ["users", "Người dùng", "people"],
  ["posts", "Bài viết", "plan"],
  ["locations", "Địa điểm", "location"],
  ["trips", "Chuyến đi", "trail"],
  ["categories", "Danh mục", "mountain"],
  ["reports", "Báo cáo vi phạm", "bell"],
  ["statistics", "Thống kê", "calendar"],
] as const

export function AdminShell({
  section,
  children,
}: {
  section: string
  children: ReactNode
}) {
  const { state, setState } = useStore()
  const [menu, setMenu] = useState(false)

  if (!isAdmin(state))
    return (
      <div className="wr-app wa-denied">
        <main className="shell wr-page">
          <Empty
            title="Bạn không có quyền quản trị"
            description="Khu vực này dành cho tài khoản Admin đang hoạt động."
          >
            <Link to={state.user ? "/" : "/login?return=%2Fadmin"} button>
              {state.user ? "Về trang chủ" : "Đăng nhập"}
            </Link>
            <Link to="/screens">Chọn phiên xem thử</Link>
          </Empty>
        </main>
      </div>
    )

  const links = (
    <nav aria-label="Điều hướng quản trị">
      {adminNav.map(([path, label, icon]) => (
        <a
          key={path}
          href={`#/admin${path ? `/${path}` : ""}`}
          aria-current={section === path ? "page" : undefined}
          onClick={() => setMenu(false)}
        >
          <Icon name={icon} />
          <span>{label}</span>
          {path === "reports" &&
            state.reports.filter((r) => !r.status || r.status === "PENDING")
              .length > 0 && (
              <span className="wa-nav-count">
                {
                  state.reports.filter(
                    (r) => !r.status || r.status === "PENDING",
                  ).length
                }
              </span>
            )}
        </a>
      ))}
    </nav>
  )

  return (
    <div className="wr-app wa-shell">
      <aside className="wa-sidebar">
        <a href="#/admin" className="wa-brand">
          <Logo light />
        </a>
        <span className="wa-nav-heading">QUẢN TRỊ HỆ THỐNG</span>
        {links}
        <div className="wa-sidebar-bottom">
          <a href="#/">
            <Icon name="arrow" />
            Về website cộng đồng
          </a>
          <small>WILDROAM · Admin</small>
        </div>
      </aside>
      <div className="wa-main">
        <header className="wa-topbar">
          <button
            className="wa-menu"
            onClick={() => setMenu(true)}
            aria-label="Mở điều hướng quản trị"
          >
            <span />
            <span />
            <span />
          </button>
          <div>
            <span className="wa-top-eyebrow">KHÔNG GIAN QUẢN TRỊ</span>
            <strong>
              {adminNav.find((n) => n[0] === section)?.[1] || "Quản trị"}
            </strong>
          </div>
          <div className="wa-top-account">
            <Badge>Phiên minh họa</Badge>
            <img src={person(state.user!).image} alt="" />
            <div>
              <strong>Quản trị viên</strong>
              <small>Quyền Admin</small>
            </div>
            <button
              title="Đăng xuất"
              onClick={() => {
                setState((s) => ({ ...s, user: null }))
                navigate("/login")
              }}
            >
              Đăng xuất
            </button>
          </div>
        </header>
        <main className="wa-content">
          <nav className="wr-breadcrumb" aria-label="Đường dẫn">
            <a href="#/admin">Quản trị</a>
            {section && (
              <>
                <span>/</span>
                <span>{adminNav.find((n) => n[0] === section)?.[1]}</span>
              </>
            )}
          </nav>
          {children}
          <footer className="wa-footnote">
            Bản giao diện tương tác · Dữ liệu mẫu lưu trong trình duyệt · Chưa
            kết nối dịch vụ quản trị thực.
          </footer>
        </main>
      </div>
      {menu && (
        <Modal title="Điều hướng quản trị" onClose={() => setMenu(false)}>
          <div className="wa-mobile-nav">
            {links}
            <Link to="/">Về website cộng đồng →</Link>
            <div className="wa-margin">
              <Action
                variant="secondary"
                onClick={() => {
                  setState((s) => ({ ...s, user: null }))
                  setMenu(false)
                  navigate("/login")
                }}
              >
                Đăng xuất
              </Action>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export function AdminTitle({
  eyebrow = "QUẢN LÝ NỘI DUNG",
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="wa-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  )
}

export function AdminFilters({
  search,
  onSearch,
  placeholder,
  children,
  onReset,
}: {
  search: string
  onSearch: (v: string) => void
  placeholder: string
  children?: ReactNode
  onReset?: () => void
}) {
  return (
    <section className="wa-filters">
      <div className="wr-searchbox">
        <Icon name="search" />
        <input
          aria-label="Tìm kiếm quản trị"
          placeholder={placeholder}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      {children}
      {onReset && (
        <button className="text-link" onClick={onReset}>
          Xóa bộ lọc
        </button>
      )}
    </section>
  )
}

export function AdminTable({
  columns,
  children,
  count,
  page,
  onPage,
  caption,
}: {
  columns: string[]
  children: ReactNode
  count: number
  page: number
  onPage: (n: number) => void
  caption: string
}) {
  return (
    <section className="wa-table-card">
      <div className="wa-table-caption">
        <h2>{caption}</h2>
        <span>{count} kết quả</span>
      </div>
      {count ? (
        <>
          <p className="wa-table-hint">
            Cuộn ngang để xem đầy đủ thông tin và thao tác.
          </p>
          <div
            className="wa-table-scroll"
            tabIndex={0}
            role="region"
            aria-label={`${caption} — bảng có thể cuộn ngang`}
          >
            <table>
              <caption className="wr-sr-only">{caption}</caption>
              <thead>
                <tr>
                  {columns.map((c) => (
                    <th scope="col" key={c}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>{children}</tbody>
            </table>
          </div>
          <div className="wa-table-bottom">
            <span>
              Hiển thị {Math.min((page - 1) * 6 + 1, count)}–
              {Math.min(page * 6, count)} / {count}
            </span>
            <Pagination
              page={page}
              total={Math.ceil(count / 6)}
              onChange={onPage}
            />
          </div>
        </>
      ) : (
        <Empty
          title="Chưa có kết quả phù hợp"
          description="Thử thay đổi từ khóa hoặc bộ lọc để xem nội dung."
        />
      )}
    </section>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const labels: Record<string, string> = {
    ACTIVE: "Đang hoạt động",
    LOCKED: "Đã khóa",
    VISIBLE: "Đang hiển thị",
    HIDDEN: "Đã ẩn",
    DELETED: "Đã xóa mềm",
    PENDING: "Chờ xử lý",
    REVIEWING: "Đang xem xét",
    RESOLVED: "Đã xử lý",
    REJECTED: "Không chấp nhận",
  }
  return (
    <Badge
      tone={
        ["LOCKED", "HIDDEN", "DELETED", "REJECTED"].includes(status)
          ? "muted"
          : ["PENDING", "REVIEWING"].includes(status)
            ? "warning"
            : ""
      }
    >
      {labels[status] || status}
    </Badge>
  )
}

export function ModerationDialog({
  title,
  message,
  label,
  onClose,
  onConfirm,
  danger = true,
}: {
  title: string
  message: string
  label: string
  onClose: () => void
  onConfirm: (reason: string) => void
  danger?: boolean
}) {
  const [reason, setReason] = useState("")
  const [busy, setBusy] = useState(false)

  return (
    <Modal
      title={title}
      onClose={() => {
        if (!busy) onClose()
      }}
    >
      <p>{message}</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (reason.trim().length < 5) return
          setBusy(true)
          setTimeout(() => {
            onConfirm(reason.trim())
            onClose()
          }, 200)
        }}
      >
        <Field
          label="Lý do thao tác *"
          hint="Ít nhất 5 ký tự. Thông tin giúp giải thích quyết định xử lý."
        >
          <textarea
            required
            minLength={5}
            maxLength={1000}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Nhập lý do cụ thể…"
          />
        </Field>
        <div className="wr-actions">
          <Action variant="secondary" disabled={busy} onClick={onClose}>
            Hủy
          </Action>
          <Action
            type="submit"
            variant={danger ? "danger" : "primary"}
            loading={busy}
          >
            {label}
          </Action>
        </div>
      </form>
    </Modal>
  )
}

export function AdminPreview({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  const mode = new URLSearchParams(location.hash.split("?")[1]).get("preview")
  if (mode === "loading") return <LoadingSurface kind="rows" />
  if (mode === "error")
    return (
      <section className="wr-panel">
        <ErrorBanner>
          Không thể tải {title.toLowerCase()}. Hãy thử lại.
        </ErrorBanner>
        <Action onClick={() => navigate(location.hash.slice(1).split("?")[0])}>
          Thử lại
        </Action>
      </section>
    )
  if (mode === "empty")
    return (
      <Empty
        title={`Chưa có ${title.toLowerCase()}`}
        description="Trạng thái rỗng mô phỏng phục vụ duyệt thiết kế."
      >
        <Link to={location.hash.slice(1).split("?")[0]}>Về danh sách</Link>
      </Empty>
    )
  return <>{children}</>
}

export function ImageCell({
  image,
  title,
  sub,
  to,
}: {
  image: string
  title: string
  sub: string
  to: string
}) {
  return (
    <a className="wa-image-cell" href={`#${to}`}>
      <img src={image} alt="" />
      <div>
        <strong>{title}</strong>
        <small>{sub}</small>
      </div>
    </a>
  )
}
