// Run from the checkout root on macOS to regenerate the teaching media for Lesson 1.
import AVFoundation
import CryptoKit
import Foundation
import ImageIO

let files = [
    ("media1.mp4", "ca34f77d6f0a0af13d55e6dec882544e2a643796ec5ad8911122eb5f0ab03db2"),
    ("media2.mp4", "fe4e33b533fa0f5ea8ff1f19801149375dc2866438e0b08fbbd2114a2b3cd840"),
    ("media3.mp4", "eab139ba7fc8aaf3d0ace44d4f0bd529115370dcd07e87dd9c3f5032bde312b6"),
    ("image18.gif", "2b3960f10076eec34158890051960dc17d6b001428e27669322980a5aec56204")
]
let output = URL(fileURLWithPath: "docs/app/prototypes/scarp-shapes-media", isDirectory: true)

func fail(_ reason: String) -> Never {
    FileHandle.standardError.write(Data("Media preparation failed: \(reason)\n".utf8))
    exit(1)
}

func extract(_ name: String, from deck: String) throws -> Data {
    let task = Process()
    task.executableURL = URL(fileURLWithPath: "/usr/bin/unzip")
    task.arguments = ["-p", deck, "ppt/media/\(name)"]
    let pipe = Pipe()
    task.standardOutput = pipe
    try task.run()
    let bytes = pipe.fileHandleForReading.readDataToEndOfFile()
    task.waitUntilExit()
    guard task.terminationStatus == 0 else { fail("Cannot extract \(name) from \(deck)") }
    return bytes
}

func savePNG(_ image: CGImage, _ name: String, width: Int, height: Int) throws {
    guard image.width == width, image.height == height else { fail("Unexpected size for \(name)") }
    let data = NSMutableData()
    guard let destination = CGImageDestinationCreateWithData(data, "public.png" as CFString, 1, nil)
        else { fail("Cannot create \(name)") }
    CGImageDestinationAddImage(destination, image, nil)
    guard CGImageDestinationFinalize(destination) else { fail("Cannot encode \(name)") }
    try (data as Data).write(to: output.appendingPathComponent(name), options: .atomic)
}

do {
    let manager = FileManager.default
    let decks = ["legacy/DEM website GUI.pptx", "legacy/mockup/DEM website GUI.pptx"]
    guard let deck = decks.first(where: { manager.fileExists(atPath: $0) }) else {
        fail("Run from the checkout root with the original DEM website GUI presentation in legacy/ or legacy/mockup/.")
    }
    // Check all four sources before replacing any files from a previous run.
    let originals = try files.map { name, expected in
        let bytes = try extract(name, from: deck)
        let digest = SHA256.hash(data: bytes).map { String(format: "%02x", $0) }.joined()
        guard digest == expected else { fail("Unrecognized slide 8 source \(name)") }
        return (output.appendingPathComponent(name), bytes)
    }
    try manager.createDirectory(at: output, withIntermediateDirectories: true)
    for (url, bytes) in originals {
        try bytes.write(to: url, options: .atomic)
        if url.pathExtension == "mp4" {
            let generator = AVAssetImageGenerator(asset: AVURLAsset(url: url))
            generator.requestedTimeToleranceBefore = .zero
            generator.requestedTimeToleranceAfter = .zero
            for (seconds, suffix) in [(0.0, "-start.png"), (14.5, ".png")] {
                let poster = try await generator.image(at: CMTime(seconds: seconds, preferredTimescale: 600))
                let name = url.deletingPathExtension().lastPathComponent + suffix
                try savePNG(poster.image, name, width: 1920, height: 1080)
                print("\(name) at \(poster.actualTime.seconds) s")
            }
        } else {
            guard let source = CGImageSourceCreateWithData(bytes as CFData, nil),
                  CGImageSourceGetCount(source) == 99 else { fail("Expected 99 measurement frames") }
            for i in 0..<99 {
                try autoreleasepool {
                    let properties = CGImageSourceCopyPropertiesAtIndex(source, i, nil) as? [CFString: Any]
                    let gif = properties?[kCGImagePropertyGIFDictionary] as? [CFString: Any]
                    guard gif?[kCGImagePropertyGIFDelayTime] as? Double == 0.2,
                          let image = CGImageSourceCreateImageAtIndex(source, i, nil) else {
                        fail("Invalid measurement frame or delay at index \(i)")
                    }
                    try savePNG(image, "frame-\(i).png", width: 2785, height: 800)
                }
            }
            print("99 measurement frames, 2785 × 800, 200 ms each")
        }
    }
} catch {
    fail(error.localizedDescription)
}
