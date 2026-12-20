import { useState, useEffect } from "react"
import { useTheme } from "../context/ThemeContext"

const API_URL = "https://github-contributions-api.jogruber.de/v4/harshbarnawa"

function pad(n) {
  return String(n).padStart(2, "0")
}

function fmtDate(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function ContributionGraph() {
  const { isDark: darkMode } = useTheme()
  const year = new Date().getFullYear()
  const [weeks, setWeeks] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [tooltip, setTooltip] = useState(null)

  useEffect(() => {
    let cancelled = false

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 9000)
    fetch(`${API_URL}?y=${year}`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("Contribution data unavailable")
        return r.json()
      })
      .then((data) => {
        if (cancelled) return

        const totalContributions = data.total?.[year] ?? 0
        setTotal(totalContributions)

        // Build lookup: date string → { count, level }
        const map = {}
        for (const c of data.contributions || []) {
          if (c.level === 0 || c.count === 0) continue // skip only when count is 0 AND level is 0
          // level comes as number 0–4
          const level = typeof c.level === "number" ? c.level : Number(c.level) || 0
          map[c.date] = { count: c.count, level }
        }

        if (!data.contributions?.length) throw new Error("No contribution data")
        const start = new Date(year, 0, 1)
        start.setDate(start.getDate() - start.getDay())
        const end = new Date(year, 11, 31)
        const allWeeks = []
        const current = new Date(start)

        while (current <= end) {
          const week = []
          for (let d = 0; d < 7; d++) {
            const ds = fmtDate(current)
            const entry = current.getFullYear() === year ? map[ds] : null
            week.push({
              date: ds,
              count: entry ? entry.count : 0,
              level: entry ? entry.level : 0,
            })
            current.setDate(current.getDate() + 1)
          }
          allWeeks.push(week)
        }

        setError(false)
        setWeeks(allWeeks)
        setLoading(false)
      })
      .catch(() => {
        if (!cancelled) {
          setError(true)
          setLoading(false)
        }
      })
      .finally(() => clearTimeout(timer))

    return () => {
      cancelled = true
      controller.abort()
      clearTimeout(timer)
    }
  }, [year])

  // Level → opacity for monochrome look
  const getOpacity = (level) => {
    const mapping = [0.04, 0.15, 0.35, 0.55, 0.85]
    return mapping[level] ?? 0.04
  }

  const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""]

  // Anchor labels to the calendar even if a month has no activity.
  const monthLabels = weeks.map((week) => {
    const first = week.find((day) => day.date.startsWith(year + "-") && day.date.endsWith("-01"))
    if (!first) return ""
    return new Date(first.date + "T00:00:00").toLocaleDateString("en-US", { month: "short" })
  })

  if (loading) {
    return (
      <div
        className={`w-full rounded-[16px] border flex items-center justify-center h-[140px] ${
          darkMode
            ? "border-[#262626] bg-[#151515]/70"
            : "border-[#d8d8d8] bg-[#efefef]/70"
        }`}
      >
        <p className={`text-[12px] ${darkMode ? "text-[#bbb]" : "text-[#575757]"}`}>
          loading contributions...
        </p>
      </div>
    )
  }

  if (error || weeks.length === 0) {
    return (
      <div
        className={`w-full rounded-[16px] border overflow-hidden ${
          darkMode
            ? "border-[#262626] bg-[#151515]/70"
            : "border-[#d8d8d8] bg-[#efefef]/70"
        }`}
      >
        <img
          src={`https://ghchart.rshah.org/${
            darkMode ? "4a4a4a" : "2f2f2f"
          }/harshbarnawa`}
          alt="GitHub contribution graph"
          className="w-full opacity-80"
          loading="lazy"
        />
      </div>
    )
  }

  const allCells = weeks.flat()
  const numWeeks = weeks.length
  const cellColor = darkMode ? "#e5e5e5" : "#2f2f2f"

  return (
    <div className="relative select-none activity-scroll">
      <div className="activity-body">
        {/* Month labels */}
        <div
          className={`flex text-[10px] mb-[3px] ${
            darkMode ? "text-[#bbb]" : "text-[#575757]"
          }`}
          style={{ paddingLeft: "32px" }}
        >
          {Array.from({ length: numWeeks }).map((_, wi) => {
            const ml = monthLabels[wi]
            return (
              <div key={wi} className="month-mark flex-1 text-left">
                {ml}
              </div>
            )
          })}
        </div>

        {/* Graph area: day labels + grid */}
        <div className="flex gap-[3px]">
          {/* Day labels column */}
          <div className="week-labels">
            {dayLabels.map((label, i) => (
              <div
                key={i}
                className={`text-[10px] leading-none flex items-center justify-end pr-1.5 ${
                  darkMode ? "text-[#bbb]" : "text-[#575757]"
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Grid container — overflow-hidden, no scroll */}
          <div className="flex-1 overflow-hidden">
            <div
              className="grid"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${numWeeks}, 1fr)`,
                gridTemplateRows: "repeat(7, 1fr)",
                gridAutoFlow: "column",
                gap: "2px",
              }}
            >
              {allCells.map((day, i) => (
                <div
                  key={i}
                  className="relative"
                  style={{ aspectRatio: "1" }}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    setTooltip({
                      x: rect.left + rect.width / 2,
                      y: rect.top - 8,
                      date: day.date,
                      count: day.count,
                    })
                  }}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <div
                    className="absolute inset-0 rounded-[2px] transition-opacity duration-100"
                    style={{
                      opacity: getOpacity(day.level),
                      backgroundColor: cellColor,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Total */}
      <div
        className={`mt-3 text-[10px] ${
          darkMode ? "text-[#bbb]" : "text-[#575757]"
        }`}
      >
        <strong className={darkMode ? "text-[#aaa]" : "text-[#666]"}>
          {total.toLocaleString()}
        </strong>{" "}
        contributions in {year}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-[999] pointer-events-none px-2.5 py-1.5 rounded-[8px] text-[11px] whitespace-nowrap -translate-x-1/2"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            backgroundColor: darkMode ? "#222" : "#e8e8e8",
            color: darkMode ? "#ccc" : "#444",
            border: `1px solid ${darkMode ? "#333" : "#ccc"}`,
          }}
        >
          <strong>{tooltip.count}</strong> contribution
          {tooltip.count !== 1 ? "s" : ""} on{" "}
          {new Date(tooltip.date + "T00:00:00").toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      )}
    </div>
  )
}

export default ContributionGraph
