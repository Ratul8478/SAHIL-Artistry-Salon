/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import serverless from 'serverless-http';
import app from '../../server';

export const handler = serverless(app);
