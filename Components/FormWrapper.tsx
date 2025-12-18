import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

interface FormWrapperProps {
    children: React.ReactNode;
    extraScrollHeight: number;
}

const FormWrapper = ({ children, extraScrollHeight }: FormWrapperProps) => {
    return (
        <KeyboardAwareScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            extraScrollHeight={extraScrollHeight}
            enableOnAndroid={true}
            scrollEnabled={false}
        >
            {children}
        </KeyboardAwareScrollView>
    );
};

export default FormWrapper;