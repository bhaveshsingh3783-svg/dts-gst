"use client";

import { Blobatar } from "@blobatar/react";
import type { BlobatarOptions } from "blobatar";
import { cn } from "@/lib/utils";

export type User = {
  /**
   * The seed. An id or an email is the better choice over a display name: it
   * is the value that does not change when somebody gets married, and a face
   * that survives a rename is the whole promise being made here.
   */
  id: string;
  name: string;
  email: string;
  role: string;
  /** Free text, styled as a pill. `active`, `invited`, `suspended`, whatever
   *  your product's words are. */
  status?: string;
  /** Already formatted. Dates are a locale decision, not this component's. */
  lastSeen?: string;
};

export type UserTableProps = {
  users: User[];
  /** Read by screen readers ahead of the table, and never shown. */
  caption?: string;
  /**
   * Passed to every face, and spread after this component's own options, so a
   * project that wants circles back or a narrower set of silhouettes says so
   * here rather than editing the cell.
   */
  blobatar?: BlobatarOptions;
  className?: string;
  onSelectUser?: (user: User) => void;
};

/** Right-aligned and muted, so the two trailing columns read as metadata
 *  rather than as two more things to compare row by row. */
const cell = "px-4 py-3 align-middle";

export function UserTable({
  users,
  caption = "Users",
  blobatar,
  className,
  onSelectUser,
}: UserTableProps) {
  return (
    /*
     * The scroller is the wrapper, not the table. A table with its own
     * `overflow-x` cannot round its corners against the border, and on a phone
     * this one is wider than the screen by design: the alternative is a
     * responsive layout that hides the columns somebody opened the page to
     * read.
     */
    <div
      className={cn(
        "border border-white/10 bg-white/[0.02] text-white w-full overflow-x-auto rounded-2xl backdrop-blur-md",
        className,
      )}
    >
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>

        <thead>
          <tr className="border-b border-white/10 text-[var(--text-subtle)] text-xs uppercase tracking-wider bg-white/[0.02]">
            {/* `scope="col"`, so that a screen reader announces the column
                name with each cell instead of reading a grid of loose values. */}
            <th scope="col" className={cn(cell, "font-semibold")}>
              Client / User
            </th>
            <th scope="col" className={cn(cell, "font-semibold")}>
              Category / Role
            </th>
            <th scope="col" className={cn(cell, "font-semibold")}>
              GST Status
            </th>
            <th scope="col" className={cn(cell, "text-right font-semibold")}>
              Last Activity
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={4} className="py-8 text-center text-sm text-[var(--text-muted)]">
                No clients or invoice records logged yet.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr
                key={user.id}
                onClick={() => onSelectUser?.(user)}
                className={cn(
                  "border-b border-white/5 hover:bg-white/[0.06] transition-colors duration-150 last:border-0",
                  onSelectUser && "cursor-pointer"
                )}
              >
                <td className={cell}>
                  <div className="flex items-center gap-3">
                    <Blobatar
                      name={user.id}
                      background="squircle"
                      {...blobatar}
                      alt=""
                      className="size-9 shrink-0 rounded-lg shadow-sm"
                    />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-white">{user.name}</div>
                      <div className="text-[var(--text-muted)] truncate text-xs">
                        {user.email}
                      </div>
                    </div>
                  </div>
                </td>

                <td className={cn(cell, "text-[var(--text-muted)]")}>{user.role}</td>

                <td className={cell}>
                  {user.status ? (
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                        user.status.toLowerCase().includes("paid") || user.status.toLowerCase().includes("active")
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                          : user.status.toLowerCase().includes("pending") || user.status.toLowerCase().includes("invited")
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                          : "border-white/10 bg-white/5 text-[var(--text-muted)]"
                      )}
                    >
                      {user.status}
                    </span>
                  ) : null}
                </td>

                <td
                  className={cn(
                    cell,
                    "text-[var(--text-muted)] text-right font-mono text-xs",
                  )}
                >
                  {user.lastSeen}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;
