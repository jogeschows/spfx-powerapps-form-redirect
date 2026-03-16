import * as React from "react";
import {
  Dialog,
  DialogType,
  DialogFooter,
  PrimaryButton,
  Spinner,
  SpinnerSize,
} from "@fluentui/react";

export interface ILoadingDialogProps {
  message?: string;
  showSpinner?: boolean;
  onClose?: () => void;
}

const LoadingDialog: React.FC<ILoadingDialogProps> = ({
  message,
  showSpinner = true,
  onClose,
}) => {
  return (
    <Dialog
      hidden={false}
      dialogContentProps={{
        type: DialogType.largeHeader,
        title: "Loading Form",
        subText: message || "Redirecting you to Power Apps form...",
      }}
    >
      {showSpinner && (
        <div style={{ textAlign: "center", margin: "20px" }}>
          <Spinner size={SpinnerSize.large} label="Please wait..." />
        </div>
      )}
      <DialogFooter>
        <PrimaryButton text="Cancel" onClick={onClose} />
      </DialogFooter>
    </Dialog>
  );
};

export default LoadingDialog;
