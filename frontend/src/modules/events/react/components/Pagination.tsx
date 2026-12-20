type Props = {
  page: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
};

export const Pagination = ({ page, totalPages, onPrevious, onNext }: Props) => (
  <div className="pagination">
    <button onClick={onPrevious} disabled={page <= 1}>
      Précédent
    </button>
    <span>
      Page {page} sur {totalPages}
    </span>
    <button onClick={onNext} disabled={page >= totalPages}>
      Suivant
    </button>
  </div>
);
