import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { CodeBlock } from "@/components/ui/code-block";
import { CodePre } from "@/components/ui/code-pre";
import { Counter } from "@/components/ui/counter";
import { Tab, Tabs } from "@/components/ui/tabs";

function MdxLink({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  const external = /^https?:\/\//i.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

const components: MDXComponents = {
  a: MdxLink,
  pre: CodePre,
  Button,
  Badge,
  Callout,
  CodeBlock,
  Counter,
  Tabs,
  Tab,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
