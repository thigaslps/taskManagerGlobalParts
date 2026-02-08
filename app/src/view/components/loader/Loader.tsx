import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CircularProgress from "@mui/material/CircularProgress";

interface LoaderProps {
  isLoading: boolean;
}

const Loader: React.FC<LoaderProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="absolute inset-0 z-5 flex items-center justify-center bg-[#f4f6f7]/80">
      <FontAwesomeIcon icon={faSpinner} spin size="3x" />
    </div>
  );
};

export default Loader;
