import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { Article } from "../content/data";
import { Filter } from "./filter";
import Link from "next/link";
export async function Reading({
  items,
  slug,
}: {
  items: Article[];
  slug?: string;
}) {
  const a = items.find((x) => x.slug === slug);
  if (!a)
    return (
      <Filter
        items={items.map(
          ({ title, date, slug, summary, category, minutes, published }) => ({
            title,
            date,
            slug,
            summary,
            category,
            minutes,
            published,
          }),
        )}
      />
    );
  const { default: Body } = await evaluate(a.mdx, runtime);
  return (
    <article className="story">
      <small>
        {a.category} · {a.date} · {a.minutes} min
      </small>
      <Body />
      {a.references.map((r) => (
        <p key={r.url}>
          <a href={r.url}>{r.title}</a>
        </p>
      ))}
      {items
        .filter((x) => x !== a && x.category === a.category)
        .map((x) => (
          <p key={x.slug}>
            <Link href={"/insights/" + x.slug}>Related: {x.title}</Link>
          </p>
        ))}
    </article>
  );
}
