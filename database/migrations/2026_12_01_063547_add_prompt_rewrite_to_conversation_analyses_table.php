<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** The assistant's suggested rewrite of the person's prompt. All three are optional: older replies have none. */
    public function up(): void
    {
        Schema::table('conversation_analyses', function (Blueprint $table) {
            $table->text('original_prompt')->nullable()->after('tip');
            $table->text('improved_prompt')->nullable()->after('original_prompt');
            $table->text('prompt_explanation')->nullable()->after('improved_prompt');
        });
    }

    public function down(): void
    {
        Schema::table('conversation_analyses', function (Blueprint $table) {
            $table->dropColumn(['original_prompt', 'improved_prompt', 'prompt_explanation']);
        });
    }
};
