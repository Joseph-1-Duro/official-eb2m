import { filterMembersByGroup, getAllMembers } from "@/lib/articles";
import type { MemberGroup } from "@/schemas/member.schema";
import MemberGridReveal from "./MemberGridReveal";

const MEMBER_SECTIONS: { group: MemberGroup; title: string }[] = [
  { group: "board-of-trustees", title: "Board of Trustees" },
  { group: "executive-committee", title: "Executive Committee Chairmen" },
];

export default function MemberSection() {
  const members = getAllMembers();

  if (members.length === 0) return null;

  return (
    <section id="members" className="member-grid">
      <div className="member-grid__inner">
        <h1 className="member-grid__title">Meet the faces of EB2M</h1>

        <div className="member-grid__sections">
          {MEMBER_SECTIONS.map(({ group, title }) => {
            const sectionMembers = filterMembersByGroup(members, group);
            if (sectionMembers.length === 0) return null;

            return (
              <section key={group} className="member-grid__section" aria-labelledby={`members-${group}`}>
                <h2 id={`members-${group}`} className="member-grid__section-title">
                  {title}
                </h2>
                <MemberGridReveal
                  members={sectionMembers}
                  hidePositionForGroup={group === "executive-committee" ? "board-of-trustees" : undefined}
                />
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
