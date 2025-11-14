
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";


const FeesModal = ({ isOpen, onClose, universityName, courses }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{universityName} - Course Fees</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {courses.map((course, index) => (
            <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{course.name}</h3>
                  <Badge variant="secondary" className="mt-1">{course.duration}</Badge>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Annual Fees</p>
                  <p className="text-xl font-bold text-primary">{course.feesRange}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-accent rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Note:</strong> Fees mentioned are approximate and subject to change. Please contact us for the most accurate and up-to-date information.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeesModal;