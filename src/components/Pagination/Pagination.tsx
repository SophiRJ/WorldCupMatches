import { Button } from "reactstrap";
import styles from "./Pagination.module.css";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisibleButtons?: number; // límite de botones numéricos visibles
}

// Paginador genérico 
// para encajar con el diseño oscuro.
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  maxVisibleButtons = 7,
}: Props) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, currentPage - Math.floor(maxVisibleButtons / 2));
  const end = Math.min(totalPages, start + maxVisibleButtons - 1);
  const adjustedStart = Math.max(1, end - maxVisibleButtons + 1);
  const pages = Array.from({ length: end - adjustedStart + 1 }, (_, i) => adjustedStart + i);

  return (
    <nav className={`d-flex justify-content-center align-items-center gap-2 ${styles.wrap}`} aria-label="Paginación">
      <Button
        color="secondary"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        &laquo; Prev
      </Button>

      <div className="d-flex gap-1 flex-wrap justify-content-center">
        {pages.map((pageNum) => (
          <Button
            key={pageNum}
            color={pageNum === currentPage ? "primary" : "outline-secondary"}
            disabled={pageNum === currentPage}
            size="sm"
            onClick={() => onPageChange(pageNum)}
          >
            {pageNum}
          </Button>
        ))}
      </div>

      <Button
        color="secondary"
        size="sm"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next &raquo;
      </Button>
    </nav>
  );
}
