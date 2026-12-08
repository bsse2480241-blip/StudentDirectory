
function PageHeader() {
  return (
    <div className="d-flex justify-content-between align-items-center mt-3 mb-3 border-bottom pb-3">
      <h2>Student Directory</h2>

      <button
        className="btn btn-primary"
        type="button"
      >
        Add New Student
      </button>
    </div>
  );
}

export default PageHeader;
