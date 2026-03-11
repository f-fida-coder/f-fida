<?php
namespace App\Core;

/**
 * Loads and provisions configuration from the /config directory.
 */
class Config {
    private static array $settings = [];

    public static function load(string $file): void {
        $path = __DIR__ . "/../../config/{$file}.php";
        if (file_exists($path)) {
            self::$settings[$file] = require $path;
        }
    }

    public static function get(string $key, $default = null) {
        $keys = explode('.', $key);
        $value = self::$settings;

        foreach ($keys as $k) {
            if (!isset($value[$k])) {
                return $default;
            }
            $value = $value[$k];
        }
        return $value;
    }
}
