import { fileSetup } from "../files/fileUtils";

export const useCloudinaryUpload = () => {
    const CLOUDINARY_URL = 'https://api.cloudinary.com/v1_1/dkeaizgbp/image/upload';
    const UPLOAD_PRESET = 'Expense-Tracker';

    const uploadImage = async (image) => {
        const formData = new FormData();

        const { fileName, } = fileSetup(image?.path);

        formData.append('file', {
            uri: image?.path,
            type: image?.mime,
            name: fileName,
        });
        formData.append('upload_preset', UPLOAD_PRESET);

        try {
            const res = await fetch(CLOUDINARY_URL, {
                method: 'POST',
                body: formData,
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            const data = await res.json();
            return data?.secure_url || '';
        } catch (error) {
            console.log(error);
            return '';
        }
    };

    return { uploadImage };
};
