"use client";
import { ArrowUpRightIcon, FolderCode } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import Link from "next/link";

interface EmptyComponentProps {
  createBoard: () => void;
}

export function EmptyComponent({ createBoard }: EmptyComponentProps) {
  return (
    <Empty className="bg-linear-to-b from-gray-50 to-gray-100 shadow border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderCode />
        </EmptyMedia>
        <EmptyTitle>No Boards Yet</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t borads any projects yet. Get started by creating your
          first board.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button onClick={createBoard}>Create Board</Button>
          <Button variant="outline" disabled>
            Import Board
          </Button>
        </div>
      </EmptyContent>
      <Button
        variant="link"
        asChild
        className="text-muted-foreground"
        size="sm"
      >
        <Link href="#">
          Learn More <ArrowUpRightIcon />
        </Link>
      </Button>
    </Empty>
  );
}
