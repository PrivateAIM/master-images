/*
 * Copyright (c) 2023.
 * Author Peter Placzek (tada5hi)
 * For the full copyright and license information,
 * view the LICENSE file that was distributed with this source code.
 */

import type { Client } from 'docken';

let instance : Client | undefined;
export async function useDockerClient() : Promise<Client> {
    const { createClient } = await import('docken');

    if (typeof instance !== 'undefined') {
        return instance;
    }

    instance = createClient();

    return instance;
}
