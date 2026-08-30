import type { Context } from '@deepseek-ai/cordis';
import Schema from '@deepseek-ai/schemastery';
export declare const name = "start-dsh-plugin";
export declare const inject: string[];
export interface Config {
    greeting: string;
    maxRetries: number;
    verbose?: boolean;
}
export declare const Config: Schema<Config>;
export declare function apply(ctx: Context, config: Config): void;
