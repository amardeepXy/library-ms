import multer from "multer";
import crypto from "crypto";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(_, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err);
      cb(null, file.fieldname + '-' + raw.toString('hex'));
    })
  }
})

export const upload = multer({
  dest: "uploads/",
  storage,
  limits: function (req: Request) {
    return { fileSize: req.user.maxUploadSize }
  }
})
