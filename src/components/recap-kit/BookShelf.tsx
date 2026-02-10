"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface Book {
  title: string;
  author: string;
  color: string;
  url?: string;
}

interface BookShelfProps {
  books: Book[];
  className?: string;
}

export default function BookShelf({ books, className }: BookShelfProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-4 sm:grid-cols-3", className)}>
      {books.map((book, i) => (
        <motion.div
          key={book.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.06 }}
        >
          {book.url ? (
            <a
              href={book.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <BookCard book={book} />
            </a>
          ) : (
            <div className="group">
              <BookCard book={book} />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <>
      <div
        className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border/50 transition-all group-hover:border-primary/30"
        style={{ backgroundColor: book.color }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <p className="text-xs font-bold leading-tight text-white/90 drop-shadow-sm">
            {book.title}
          </p>
          <p className="mt-1 text-[10px] text-white/60">{book.author}</p>
        </div>
        {book.url && (
          <div className="absolute right-2 top-2 rounded-full bg-background/60 p-1 opacity-0 transition-opacity group-hover:opacity-100">
            <ExternalLink className="h-3 w-3 text-foreground" />
          </div>
        )}
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-foreground leading-tight">
        {book.title}
      </p>
      <p className="text-center text-[10px] text-muted-foreground">{book.author}</p>
    </>
  );
}
