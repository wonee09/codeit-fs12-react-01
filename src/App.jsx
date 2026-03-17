import React from "react";

const App = () => {
  const appTitle = "팀 관리 대시보드";
  const currentUser = {
    id: "u-1004",
    name: "Won",
    role: "Admin",
    lastLogin: "2026-03-17 09:12",
  };

  const navItems = [
    { id: "nav-home", label: "홈", href: "#home", isActive: true },
    { id: "nav-members", label: "멤버", href: "#members", isActive: false },
    {
      id: "nav-projects",
      label: "프로젝트",
      href: "#projects",
      isActive: false,
    },
    { id: "nav-settings", label: "설정", href: "#settings", isActive: false },
  ];

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      team: "Platform",
      isActive: true,
      tags: ["mentor", "oncall"],
      joinedAt: "2025-11-02",
    },
    {
      id: 2,
      name: "Jane Doe",
      email: "jane.doe@example.com",
      team: "Design",
      isActive: false,
      tags: ["contract"],
      joinedAt: "2024-07-19",
    },
    {
      id: 3,
      name: "John Smith",
      email: "john.smith@example.com",
      team: "Data",
      isActive: true,
      tags: ["new", "pairing"],
      joinedAt: "2026-02-10",
    },
    {
      id: 4,
      name: "Alice Park",
      email: "alice.park@example.com",
      team: "Platform",
      isActive: true,
      tags: [],
      joinedAt: "2023-03-04",
    },
  ];

  const projects = [
    {
      id: "p-1",
      name: "Landing Revamp",
      ownerTeam: "Design",
      status: "In Progress",
      due: "2026-04-05",
      risks: ["scope"],
    },
    {
      id: "p-2",
      name: "Data Quality v2",
      ownerTeam: "Data",
      status: "Blocked",
      due: "2026-03-28",
      risks: ["dependency", "infra"],
    },
    {
      id: "p-3",
      name: "Auth Hardening",
      ownerTeam: "Platform",
      status: "Done",
      due: "2026-03-01",
      risks: [],
    },
  ];

  const formDraft = {
    name: "New Member",
    email: "new.member@example.com",
    team: "Platform",
    isActive: true,
    tagsText: "onboarding, buddy",
  };

  const teams = [];
  for (const u of users) {
    if (!teams.includes(u.team)) teams.push(u.team);
  }

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter((u) => u.isActive).length,
    inactiveUsers: users.filter((u) => !u.isActive).length,
    teams,
  };

  const topNotices = [
    {
      id: "n-1",
      tone: "info",
      title: "이번 주 배포 일정",
      body: "목요일 18:00에 릴리즈 윈도우가 있어요. 변경사항을 수요일까지 확정해주세요.",
    },
    {
      id: "n-2",
      tone: "warning",
      title: "의존성 점검 필요",
      body: "일부 프로젝트가 외부 API 변경에 의해 영향 받을 수 있어요.",
    },
  ];

  return (
    <div>
      <section>
        <header>
          <div>
            <h1>{appTitle}</h1>
            <p>
              로그인: <strong>{currentUser.name}</strong> ({currentUser.role}) /
              마지막 접속 <span>{currentUser.lastLogin}</span>
            </p>
          </div>
        </header>
      </section>

      <section>
        <div>
          {/* 좌측 네비게이션 (사이드바 예시) */}
          <aside>
            <h2>메뉴</h2>
            <nav>
              <ul>
                {navItems.map((item) => (
                  <li key={item.id}>
                    {item.isActive ? (
                      <strong>{item.label}</strong>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* 메인 콘텐츠 */}
          <main>
            {/* 공지사항 */}
            <section>
              <h2>공지</h2>
              <ul>
                {topNotices.map((n) => (
                  <li key={n.id}>
                    <div>
                      <strong>[{n.tone.toUpperCase()}]</strong> {n.title}
                    </div>
                    <div>{n.body}</div>
                  </li>
                ))}
              </ul>
            </section>

            {/* 통계 카드들 */}
            <section>
              <h2>요약</h2>
              <div>
                <article>
                  <h3>전체 멤버</h3>
                  <div>{stats.totalUsers}</div>
                </article>
                <article>
                  <h3>활성</h3>
                  <div>{stats.activeUsers}</div>
                </article>
                <article>
                  <h3>비활성</h3>
                  <div>{stats.inactiveUsers}</div>
                </article>
                <article>
                  <h3>팀</h3>
                  <ul>
                    {stats.teams.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </section>

            {/* 멤버 테이블 */}
            <section>
              <h2>멤버</h2>
              <p>
                전체: <strong>{users.length}</strong>명
              </p>

              {users.length === 0 ? (
                <div>
                  <strong>결과 없음</strong>
                  <div>표시할 멤버가 없습니다.</div>
                </div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>이름</th>
                      <th>이메일</th>
                      <th>팀</th>
                      <th>상태</th>
                      <th>태그</th>
                      <th>가입일</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>
                          <strong>{u.name}</strong>
                        </td>
                        <td>{u.email}</td>
                        <td>{u.team}</td>
                        <td>{u.isActive ? "Active" : "Inactive"}</td>
                        <td>
                          {u.tags.length > 0 ? (
                            <ul>
                              {u.tags.map((tag) => (
                                <li key={`${u.id}-${tag}`}>{tag}</li>
                              ))}
                            </ul>
                          ) : (
                            <span>-</span>
                          )}
                        </td>
                        <td>{u.joinedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            {/* 프로젝트 목록 */}
            <section>
              <h2>프로젝트</h2>
              <ul>
                {projects.map((p) => {
                  const isBlocked = p.status === "Blocked";
                  const hasRisks = p.risks.length > 0;

                  return (
                    <li key={p.id}>
                      <article>
                        <header>
                          <div>
                            <strong>{p.name}</strong>{" "}
                            <span>({p.ownerTeam})</span>
                          </div>
                          <div>
                            상태: <strong>{p.status}</strong> / Due:{" "}
                            <span>{p.due}</span>
                          </div>
                        </header>

                        {isBlocked ? (
                          <div>
                            <strong>주의:</strong> 현재 Blocked 상태입니다.
                            (나중에 Alert 컴포넌트)
                          </div>
                        ) : null}

                        <div>
                          <div>리스크</div>
                          {hasRisks ? (
                            <ul>
                              {p.risks.map((r) => (
                                <li key={`${p.id}-${r}`}>{r}</li>
                              ))}
                            </ul>
                          ) : (
                            <div>없음</div>
                          )}
                        </div>

                        <footer>
                          <div>
                            요약: {p.status === "Done" ? "완료" : "진행중/대기"}
                          </div>
                        </footer>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* 정적 정보 카드(폼 대신) */}
            <section>
              <h2>미리보기(정적)</h2>
              <p>
                원래 폼/입력으로 만들 수 있는 영역을, 지금은 정적 데이터로만
                표시합니다.
              </p>
              <ul>
                <li>
                  이름: <strong>{formDraft.name}</strong>
                </li>
                <li>이메일: {formDraft.email}</li>
                <li>팀: {formDraft.team}</li>
                <li>활성: {formDraft.isActive ? "true" : "false"}</li>
                <li>태그: {formDraft.tagsText}</li>
              </ul>
            </section>
          </main>
        </div>
      </section>

      <footer>
        <section>
          <strong>ⓒ 2026 Example Corp.</strong> | 대표: 홍길동 | 사업자등록번호:
          120-81-12345 | 서울특별시 강남구 테헤란로 123 | contact@example.com
        </section>
      </footer>
    </div>
  );
};

export default App;
