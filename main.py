import cv2
import numpy as np

def main():
    # 1. Buka Kamera
    cap = cv2.VideoCapture(0)

    # --- KONSTANTA UNTUK JARAK (KALIBRASI) --- # <<< BARU
    # Lebar asli objek dalam cm (Misal: Lebar bola/kertas adalah 10 cm)
    KNOWN_WIDTH = 10.0  
    # Focal Length (Nilai ini harus dicari lewat kalibrasi, ini nilai dummy)
    FOCAL_LENGTH = 500.0 

    while True:
        # Baca frame dari kamera
        ret, frame = cap.read()
        if not ret:
            break

        # 2. Preprocessing
        blurred = cv2.GaussianBlur(frame, (11, 11), 0)
        hsv = cv2.cvtColor(blurred, cv2.COLOR_BGR2HSV)

        # 3. Definisikan Rentang Warna
        lower_green = np.array([40, 70, 70])
        upper_green = np.array([80, 255, 255])
        
        lower_red1 = np.array([0, 70, 70])
        upper_red1 = np.array([10, 255, 255])
        lower_red2 = np.array([170, 70, 70])
        upper_red2 = np.array([180, 255, 255])

        # 4. Membuat Mask
        mask_green = cv2.inRange(hsv, lower_green, upper_green)
        
        mask_red1 = cv2.inRange(hsv, lower_red1, upper_red1)
        mask_red2 = cv2.inRange(hsv, lower_red2, upper_red2)
        mask_red = cv2.add(mask_red1, mask_red2)

        # Bersihkan noise
        mask_green = cv2.erode(mask_green, None, iterations=2)
        mask_green = cv2.dilate(mask_green, None, iterations=2)
        
        mask_red = cv2.erode(mask_red, None, iterations=2)
        mask_red = cv2.dilate(mask_red, None, iterations=2)

        # 5. Cari Kontur dan Klasifikasi
        # Kita kirimkan juga KNOWN_WIDTH dan FOCAL_LENGTH ke fungsi # <<< BARU
        detect_color(frame, mask_green, "Hijau", (0, 255, 0), KNOWN_WIDTH, FOCAL_LENGTH)
        detect_color(frame, mask_red, "Merah", (0, 0, 255), KNOWN_WIDTH, FOCAL_LENGTH)

        # Tampilkan hasil
        cv2.imshow("Frame Asli", frame)
        
        key = cv2.waitKey(1) & 0xFF
        if key == ord("q"):
            break

    cap.release()
    cv2.destroyAllWindows()

# Fungsi dimodifikasi untuk menerima parameter jarak
def detect_color(frame, mask, label_text, color_bgr, known_width, focal_length):
    # Cari kontur pada mask
    contours, _ = cv2.findContours(mask.copy(), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    if len(contours) > 0:
        # Ambil kontur terbesar
        c = max(contours, key=cv2.contourArea)
        
        # Gambar kotak pembatas jika cukup besar
        if cv2.contourArea(c) > 500:
            x, y, w, h = cv2.boundingRect(c)
            
            # --- HITUNG JARAK --- # <<< BARU
            # Rumus: Distance = (Width_Asli * Focal_Length) / Width_Pixel
            if w > 0: # Hindari pembagian dengan nol
                distance = (known_width * focal_length) / w
                
                # Update Label dengan Jarak
                label_full = f"{label_text} {distance:.1f}cm"
            else:
                label_full = label_text

            # Gambar Kotak dan Teks
            cv2.rectangle(frame, (x, y), (x+w, y+h), color_bgr, 2)
            cv2.putText(frame, label_full, (x, y-10), 
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, color_bgr, 2)

if __name__ == "__main__":
    main()


    